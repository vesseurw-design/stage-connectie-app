/**
 * StageConnectie - Lokale Staging & Proefomgeving Server
 *
 * Draait volledig lokaal op je Mac (standaard op http://localhost:8080)
 * zonder Docker en 100% losgekoppeld van de live Supabase projecten (GHPC / De Poort).
 *
 * Bevat:
 *  - Statische webserver voor alle HTML/JS/CSS bestanden
 *  - Lokale Supabase Auth API (/auth/v1/*)
 *  - Lokale Supabase PostgREST Database API (/rest/v1/*) met opslag in ./local-staging/db.json
 *  - Lokale Supabase Storage API (/storage/v1/*) voor PDF-stageovereenkomsten in ./local-staging/storage/
 *  - Lokale Edge Functions emulatie (/functions/v1/*)
 */

const http = require('http');
const fs = require('fs');
const path = require('path');
const crypto = require('crypto');

const PORT = parseInt(process.env.PORT || '8080', 10);
const ROOT_DIR = __dirname;
const DATA_DIR = path.join(ROOT_DIR, 'local-staging');
const DB_FILE = path.join(DATA_DIR, 'db.json');
const STORAGE_DIR = path.join(DATA_DIR, 'storage');

if (!fs.existsSync(DATA_DIR)) fs.mkdirSync(DATA_DIR, { recursive: true });
if (!fs.existsSync(STORAGE_DIR)) fs.mkdirSync(STORAGE_DIR, { recursive: true });

// Hulpfunctie om een geldige JWT te maken voor @supabase/supabase-js
function createLocalJwt(user) {
    const header = Buffer.from(JSON.stringify({ alg: 'HS256', typ: 'JWT' })).toString('base64url');
    const now = Math.floor(Date.now() / 1000);
    const payload = Buffer.from(JSON.stringify({
        aud: 'authenticated',
        exp: now + 86400 * 7,
        iat: now,
        iss: `http://localhost:${PORT}/auth/v1`,
        sub: user.id,
        email: user.email,
        phone: '',
        app_metadata: user.app_metadata || { provider: 'email', providers: ['email'], role: user.role || 'authenticated' },
        user_metadata: user.user_metadata || { role: user.role || 'authenticated' },
        role: 'authenticated'
    })).toString('base64url');
    const signature = crypto.createHmac('sha256', 'local-staging-secret').update(`${header}.${payload}`).digest('base64url');
    return `${header}.${payload}.${signature}`;
}

function decodeJwtSub(authHeader) {
    if (!authHeader || !authHeader.startsWith('Bearer ')) return null;
    const token = authHeader.slice(7).trim();
    const parts = token.split('.');
    if (parts.length !== 3) return null;
    try {
        return JSON.parse(Buffer.from(parts[1], 'base64url').toString('utf8'));
    } catch (e) {
        return null;
    }
}

// Genereer realistische proefdata voor het huidige schooljaar
function createInitialDatabase() {
    const nowIso = new Date().toISOString();
    const supervisorId = '11111111-1111-4111-8111-111111111111';
    const company1Id = '22222222-2222-4222-8222-222222222221';
    const company2Id = '22222222-2222-4222-8222-222222222222';
    const company3Id = '22222222-2222-4222-8222-222222222223';

    const student1Id = '33333333-3333-4333-8333-333333333331';
    const student2Id = '33333333-3333-4333-8333-333333333332';
    const student3Id = '33333333-3333-4333-8333-333333333333';

    const adminUserId = '99999999-9999-4999-8999-999999999999';

    return {
        users: [
            {
                id: adminUserId,
                email: 'admin@lokaal.nl',
                password: 'WelkomGHPC2026!',
                role: 'admin',
                app_metadata: { provider: 'email', providers: ['email'], role: 'admin' },
                user_metadata: { role: 'admin', name: 'Willemien Vesseur' }
            },
            {
                id: '99999999-9999-4999-8999-999999999998',
                email: 'w.vesseur@youscope.nl',
                password: 'WelkomGHPC2026!',
                role: 'admin',
                app_metadata: { provider: 'email', providers: ['email'], role: 'admin' },
                user_metadata: { role: 'admin', name: 'Willemien Vesseur' }
            },
            {
                id: supervisorId,
                email: 'stage@begeleider.nl',
                password: 'WelkomGHPC2026!',
                role: 'supervisor',
                app_metadata: { provider: 'email', providers: ['email'], role: 'supervisor' },
                user_metadata: { role: 'supervisor', supervisor_id: supervisorId, name: 'Willemien Vesseur' }
            },
            {
                id: company1Id,
                email: 'test@testbedrijf.nl',
                password: 'WelkomGHPC2026!',
                role: 'employer',
                app_metadata: { provider: 'email', providers: ['email'], role: 'employer' },
                user_metadata: { role: 'employer', company_id: company1Id, company_name: 'Elysee Dental (Lokaal)' }
            },
            {
                id: company2Id,
                email: 'bakkerij@lokaal.nl',
                password: 'WelkomGHPC2026!',
                role: 'employer',
                app_metadata: { provider: 'email', providers: ['email'], role: 'employer' },
                user_metadata: { role: 'employer', company_id: company2Id, company_name: 'Bakkerij De Korenaar (Lokaal)' }
            },
            {
                id: student1Id,
                email: 'fake@leerling.nl',
                password: 'WelkomGHPC2026!',
                role: 'student',
                app_metadata: { provider: 'email', providers: ['email'], role: 'student' },
                user_metadata: { role: 'student', student_id: student1Id, name: 'Sanne de Vries (Proefleerling)' }
            },
            {
                id: student2Id,
                email: 'liam@lokaal.nl',
                password: 'WelkomGHPC2026!',
                role: 'student',
                app_metadata: { provider: 'email', providers: ['email'], role: 'student' },
                user_metadata: { role: 'student', student_id: student2Id, name: 'Liam Bakker (Proefleerling)' }
            },
            {
                id: student3Id,
                email: 'noah@lokaal.nl',
                password: 'WelkomGHPC2026!',
                role: 'student',
                app_metadata: { provider: 'email', providers: ['email'], role: 'student' },
                user_metadata: { role: 'student', student_id: student3Id, name: 'Noah Jansen (Proefleerling)' }
            }
        ],
        stagebegeleiders: [
            {
                id: supervisorId,
                name: 'Willemien Vesseur',
                email: 'stage@begeleider.nl',
                phone: '06-12345678',
                whatsapp_enabled: true,
                terms_accepted_at: nowIso,
                created_at: nowIso
            }
        ],
        Bedrijven: [
            {
                id: company1Id,
                company_name: 'Elysee Dental (Lokaal)',
                email: 'test@testbedrijf.nl',
                phone: '0172-653300',
                address: 'Edisonweg 12, Alphen aan den Rijn',
                branche: 'Zorg & Welzijn',
                contact_person: 'Davey Gramberg',
                terms_accepted_at: nowIso,
                created_at: nowIso
            },
            {
                id: company2Id,
                company_name: 'Bakkerij De Korenaar (Lokaal)',
                email: 'bakkerij@lokaal.nl',
                phone: '0172-445566',
                address: 'Hoofdstraat 45, Alphen aan den Rijn',
                branche: 'Horeca',
                contact_person: 'Jan de Bakker',
                terms_accepted_at: nowIso,
                created_at: nowIso
            },
            {
                id: company3Id,
                company_name: 'Garage Van Dijk (Lokaal)',
                email: 'garage@lokaal.nl',
                phone: '0172-778899',
                address: 'Industrieweg 8, Alphen aan den Rijn',
                branche: 'Techniek',
                contact_person: 'Peter van Dijk',
                terms_accepted_at: nowIso,
                created_at: nowIso
            }
        ],
        Students: [
            {
                id: student1Id,
                name: 'Sanne de Vries (Proefleerling)',
                student_number: '2026001',
                company_id: company1Id,
                supervisor_id: supervisorId,
                scheduled_days: ['Do', 'Vr'],
                class: '4A',
                school_year: '2026-2027',
                email: 'fake@leerling.nl',
                stage_start_date: '2026-09-01',
                stage_end_date: '2027-06-30',
                contract_submitted: false,
                terms_accepted_at: nowIso,
                created_at: nowIso
            },
            {
                id: student2Id,
                name: 'Liam Bakker (Proefleerling)',
                student_number: '2026002',
                company_id: company2Id,
                supervisor_id: supervisorId,
                scheduled_days: ['Ma', 'Di'],
                class: '4A',
                school_year: '2026-2027',
                email: 'liam@lokaal.nl',
                stage_start_date: '2026-09-01',
                stage_end_date: '2027-06-30',
                contract_submitted: true,
                terms_accepted_at: nowIso,
                created_at: nowIso
            },
            {
                id: student3Id,
                name: 'Noah Jansen (Proefleerling)',
                student_number: '2026003',
                company_id: company3Id,
                supervisor_id: supervisorId,
                scheduled_days: ['Wo', 'Do'],
                class: '3B',
                school_year: '2026-2027',
                email: 'noah@lokaal.nl',
                stage_start_date: '2026-09-01',
                stage_end_date: '2027-06-30',
                contract_submitted: false,
                terms_accepted_at: nowIso,
                created_at: nowIso
            }
        ],
        Attendance: [
            {
                id: '44444444-4444-4444-8444-444444444401',
                student_id: student1Id,
                employer_id: company1Id,
                date: '2026-10-15',
                status: 'present',
                student_status: 'present',
                student_hours: 8,
                minutes_late: 0,
                notes: 'Goed gewerkt bij de receptie',
                created_at: nowIso,
                updated_at: nowIso
            },
            {
                id: '44444444-4444-4444-8444-444444444402',
                student_id: student1Id,
                employer_id: company1Id,
                date: '2026-10-16',
                status: 'present',
                student_status: 'present',
                student_hours: 8,
                minutes_late: 0,
                notes: null,
                created_at: nowIso,
                updated_at: nowIso
            },
            {
                id: '44444444-4444-4444-8444-444444444403',
                student_id: student1Id,
                employer_id: company1Id,
                date: '2026-10-22',
                status: 'late',
                student_status: 'late',
                student_hours: 7.5,
                minutes_late: 15,
                notes: 'Bus had vertraging',
                created_at: nowIso,
                updated_at: nowIso
            },
            {
                id: '44444444-4444-4444-8444-444444444404',
                student_id: student1Id,
                employer_id: company1Id,
                date: '2026-10-23',
                status: 'sick',
                student_status: 'sick',
                student_hours: 0,
                minutes_late: 0,
                notes: 'Ziekgemeld door ouders',
                created_at: nowIso,
                updated_at: nowIso
            },
            {
                id: '44444444-4444-4444-8444-444444444405',
                student_id: student2Id,
                employer_id: company2Id,
                date: '2026-10-26',
                status: 'present',
                student_status: 'present',
                student_hours: 8,
                minutes_late: 0,
                notes: 'Brooddeeg afgewogen',
                created_at: nowIso,
                updated_at: nowIso
            },
            {
                id: '44444444-4444-4444-8444-444444444406',
                student_id: student2Id,
                employer_id: company2Id,
                date: '2026-10-27',
                status: null,
                student_status: 'present',
                student_hours: 8,
                minutes_late: 0,
                notes: 'Wacht nog op bevestiging werkgever',
                created_at: nowIso,
                updated_at: nowIso
            }
        ],
        Vakanties: [
            {
                id: '55555555-5555-4555-8555-555555555501',
                name: 'Herfstvakantie 2026',
                start_date: '2026-10-19',
                end_date: '2026-10-21',
                created_at: nowIso
            },
            {
                id: '55555555-5555-4555-8555-555555555502',
                name: 'Kerstvakantie 2026',
                start_date: '2026-12-21',
                end_date: '2027-01-01',
                created_at: nowIso
            }
        ],
        Branches: [
            { id: '66666666-6666-4666-8666-666666666601', name: 'Zorg & Welzijn', is_custom: false, created_at: nowIso },
            { id: '66666666-6666-4666-8666-666666666602', name: 'Horeca', is_custom: false, created_at: nowIso },
            { id: '66666666-6666-4666-8666-666666666603', name: 'Retail', is_custom: false, created_at: nowIso },
            { id: '66666666-6666-4666-8666-666666666604', name: 'ICT & Technologie', is_custom: false, created_at: nowIso },
            { id: '66666666-6666-4666-8666-666666666605', name: 'Bouw & Constructie', is_custom: false, created_at: nowIso },
            { id: '66666666-6666-4666-8666-666666666606', name: 'Techniek', is_custom: false, created_at: nowIso },
            { id: '66666666-6666-4666-8666-666666666607', name: 'Administratie & Kantoor', is_custom: false, created_at: nowIso },
            { id: '66666666-6666-4666-8666-666666666608', name: 'Sport & Recreatie', is_custom: false, created_at: nowIso },
            { id: '66666666-6666-4666-8666-666666666609', name: 'Agrarisch', is_custom: false, created_at: nowIso },
            { id: '66666666-6666-4666-8666-666666666610', name: 'Overig', is_custom: false, created_at: nowIso }
        ],
        DemoCodes: [],
        push_subscriptions: [],
        Stageovereenkomsten: (() => {
            const samplePdfPath = path.join(ROOT_DIR, 'voorbeeld-stageovereenkomst-ghpc.pdf');
            if (fs.existsSync(samplePdfPath)) {
                const pdfBytes = fs.readFileSync(samplePdfPath);
                const storageDest = path.join(STORAGE_DIR, 'stageovereenkomsten', `student_${student1Id}.pdf`);
                fs.mkdirSync(path.dirname(storageDest), { recursive: true });
                fs.writeFileSync(storageDest, pdfBytes);
                return [
                    {
                        id: '77777777-7777-4777-8777-777777777701',
                        student_id: student1Id,
                        student_name: 'Sanne de Vries (Proefleerling)',
                        company_id: company1Id,
                        supervisor_id: supervisorId,
                        storage_path: `student_${student1Id}.pdf`,
                        pdf_base64: pdfBytes.toString('base64'),
                        status: 'pending_signatures',
                        signatures: {},
                        printed_by_admin_at: null,
                        printed_by_supervisor_at: null,
                        archived_at: null,
                        uploaded_by: 'School (LVS Export)',
                        created_at: nowIso,
                        updated_at: nowIso
                    }
                ];
            }
            return [];
        })()
    };
}

function loadDb() {
    if (!fs.existsSync(DB_FILE)) {
        const initial = createInitialDatabase();
        fs.writeFileSync(DB_FILE, JSON.stringify(initial, null, 2), 'utf8');
        return initial;
    }
    try {
        return JSON.parse(fs.readFileSync(DB_FILE, 'utf8'));
    } catch (e) {
        const initial = createInitialDatabase();
        fs.writeFileSync(DB_FILE, JSON.stringify(initial, null, 2), 'utf8');
        return initial;
    }
}

function saveDb(db) {
    fs.writeFileSync(DB_FILE, JSON.stringify(db, null, 2), 'utf8');
}

// Tabelnaam normaliseren (case-insensitive matching op bestaande tabellen)
function resolveTableName(db, rawName) {
    const clean = decodeURIComponent(rawName || '').replace(/^"|"$/g, '');
    if (db[clean]) return clean;
    const found = Object.keys(db).find(k => k.toLowerCase() === clean.toLowerCase());
    if (found) return found;
    db[clean] = [];
    return clean;
}

// PostgREST filter-conditie evalueren voor één rij
function evaluateSingleCondition(row, col, expr) {
    if (expr === undefined || expr === null) return true;
    const val = row[col];

    if (expr.startsWith('eq.')) {
        const target = expr.slice(3);
        if (target === 'true') return val === true;
        if (target === 'false') return val === false;
        if (target === 'null') return val === null || val === undefined;
        return String(val ?? '') === target;
    }
    if (expr.startsWith('neq.')) {
        const target = expr.slice(4);
        return String(val ?? '') !== target;
    }
    if (expr.startsWith('ilike.')) {
        const pattern = expr.slice(6).replace(/%/g, '.*').replace(/\*/g, '.*');
        const regex = new RegExp(`^${pattern}$`, 'i');
        return regex.test(String(val ?? ''));
    }
    if (expr.startsWith('like.')) {
        const pattern = expr.slice(5).replace(/%/g, '.*').replace(/\*/g, '.*');
        const regex = new RegExp(`^${pattern}$`);
        return regex.test(String(val ?? ''));
    }
    if (expr.startsWith('gte.')) {
        const target = expr.slice(4);
        return String(val ?? '') >= target;
    }
    if (expr.startsWith('gt.')) {
        const target = expr.slice(3);
        return String(val ?? '') > target;
    }
    if (expr.startsWith('lte.')) {
        const target = expr.slice(4);
        return String(val ?? '') <= target;
    }
    if (expr.startsWith('lt.')) {
        const target = expr.slice(3);
        return String(val ?? '') < target;
    }
    if (expr.startsWith('is.')) {
        const target = expr.slice(3).toLowerCase();
        if (target === 'null') return val === null || val === undefined;
        if (target === 'true') return val === true;
        if (target === 'false') return val === false;
    }
    if (expr.startsWith('in.')) {
        const inner = expr.slice(3).replace(/^\(|\)$/g, '');
        if (!inner) return false;
        const items = inner.split(',').map(s => s.trim().replace(/^"|"$/g, ''));
        return items.includes(String(val ?? ''));
    }
    return true;
}

// Filter alle rijen op basis van PostgREST URLSearchParams
function filterRows(rows, searchParams) {
    let result = [...rows];
    for (const [key, value] of searchParams.entries()) {
        if (['select', 'order', 'limit', 'offset', 'on_conflict', 'columns'].includes(key)) continue;
        if (key === 'or') {
            // bijv. (supervisor_id.eq.123,class.eq.4A)
            const inner = value.replace(/^\(|\)$/g, '');
            const parts = inner.split(',');
            result = result.filter(row => {
                return parts.some(part => {
                    const dotIdx = part.indexOf('.');
                    if (dotIdx === -1) return false;
                    const col = part.slice(0, dotIdx);
                    const cond = part.slice(dotIdx + 1);
                    return evaluateSingleCondition(row, col, cond);
                });
            });
        } else {
            result = result.filter(row => evaluateSingleCondition(row, key, value));
        }
    }

    // Order toepassen
    const orderParam = searchParams.get('order');
    if (orderParam) {
        const orders = orderParam.split(',');
        result.sort((a, b) => {
            for (const ord of orders) {
                const [col, dir] = ord.split('.');
                const av = a[col] ?? '';
                const bv = b[col] ?? '';
                if (av < bv) return dir === 'desc' ? 1 : -1;
                if (av > bv) return dir === 'desc' ? -1 : 1;
            }
            return 0;
        });
    }

    // Limit toepassen
    const limitParam = searchParams.get('limit');
    if (limitParam) {
        const lim = parseInt(limitParam, 10);
        if (!isNaN(lim)) result = result.slice(0, lim);
    }

    return result;
}

function readRequestBody(req) {
    return new Promise((resolve, reject) => {
        const chunks = [];
        req.on('data', chunk => chunks.push(chunk));
        req.on('end', () => resolve(Buffer.concat(chunks)));
        req.on('error', reject);
    });
}

function sendJson(res, status, data, extraHeaders = {}) {
    const body = data === null || data === undefined ? '' : JSON.stringify(data);
    res.writeHead(status, {
        'Content-Type': 'application/json; charset=utf-8',
        'Access-Control-Allow-Origin': '*',
        'Access-Control-Allow-Methods': 'GET, POST, PUT, PATCH, DELETE, OPTIONS, HEAD',
        'Access-Control-Allow-Headers': 'Content-Type, Authorization, apikey, Prefer, X-Client-Info, Range, Accept-Profile, Content-Profile',
        'Access-Control-Expose-Headers': 'Content-Range, Range-Unit',
        ...extraHeaders
    });
    res.end(body);
}

const MIME_TYPES = {
    '.html': 'text/html; charset=utf-8',
    '.js': 'application/javascript; charset=utf-8',
    '.css': 'text/css; charset=utf-8',
    '.json': 'application/json; charset=utf-8',
    '.png': 'image/png',
    '.jpg': 'image/jpeg',
    '.jpeg': 'image/jpeg',
    '.svg': 'image/svg+xml',
    '.ico': 'image/x-icon',
    '.pdf': 'application/pdf',
    '.woff': 'font/woff',
    '.woff2': 'font/woff2'
};

const server = http.createServer(async (req, res) => {
    // CORS Preflight
    if (req.method === 'OPTIONS') {
        res.writeHead(204, {
            'Access-Control-Allow-Origin': '*',
            'Access-Control-Allow-Methods': 'GET, POST, PUT, PATCH, DELETE, OPTIONS, HEAD',
            'Access-Control-Allow-Headers': 'Content-Type, Authorization, apikey, Prefer, X-Client-Info, Range, Accept-Profile, Content-Profile, x-upsert, cache-control'
        });
        return res.end();
    }

    const parsedUrl = new URL(req.url, `http://localhost:${PORT}`);
    const pathname = parsedUrl.pathname;

    // 0. Speciale lokale beheer-endpoints (Reset proefdata & status)
    if (pathname === '/__local_staging/reset' && req.method === 'POST') {
        const fresh = createInitialDatabase();
        saveDb(fresh);
        return sendJson(res, 200, { ok: true, message: 'Lokale proefdatabase gereset naar beginstand!' });
    }
    if (pathname === '/__local_staging/status' && req.method === 'GET') {
        const db = loadDb();
        return sendJson(res, 200, {
            ok: true,
            environment: 'local-staging',
            counts: {
                students: (db.Students || []).length,
                companies: (db.Bedrijven || []).length,
                supervisors: (db.stagebegeleiders || []).length,
                attendance: (db.Attendance || []).length
            }
        });
    }

    // 1. SUPABASE AUTH API (/auth/v1/*)
    if (pathname.startsWith('/auth/v1/')) {
        const db = loadDb();
        const rawBody = await readRequestBody(req);
        let body = {};
        try {
            if (rawBody.length > 0) body = JSON.parse(rawBody.toString('utf8'));
        } catch (e) {}

        if (pathname === '/auth/v1/token') {
            const grantType = parsedUrl.searchParams.get('grant_type');
            if (grantType === 'password') {
                const email = String(body.email || '').trim().toLowerCase();
                const password = String(body.password || '');
                let user = (db.users || []).find(u => String(u.email || '').toLowerCase() === email);

                // Als een stagiair, bedrijf of begeleider in de tabellen staat maar nog niet in db.users, maak automatisch aan in de lokale proefomgeving
                if (!user) {
                    const sup = (db.stagebegeleiders || []).find(s => String(s.email || '').toLowerCase() === email);
                    const comp = (db.Bedrijven || []).find(c => String(c.email || '').toLowerCase() === email);
                    const stu = (db.Students || []).find(s => String(s.email || '').toLowerCase() === email);
                    if (sup) {
                        user = {
                            id: sup.id,
                            email: sup.email,
                            password: password || 'WelkomGHPC2026!',
                            role: 'supervisor',
                            app_metadata: { provider: 'email', providers: ['email'], role: 'supervisor' },
                            user_metadata: { role: 'supervisor', supervisor_id: sup.id, name: sup.name }
                        };
                        db.users.push(user);
                        saveDb(db);
                    } else if (comp) {
                        user = {
                            id: comp.id,
                            email: comp.email,
                            password: password || 'WelkomGHPC2026!',
                            role: 'employer',
                            app_metadata: { provider: 'email', providers: ['email'], role: 'employer' },
                            user_metadata: { role: 'employer', company_id: comp.id, company_name: comp.company_name }
                        };
                        db.users.push(user);
                        saveDb(db);
                    } else if (stu) {
                        user = {
                            id: stu.id,
                            email: stu.email,
                            password: password || 'WelkomGHPC2026!',
                            role: 'student',
                            app_metadata: { provider: 'email', providers: ['email'], role: 'student' },
                            user_metadata: { role: 'student', student_id: stu.id, name: stu.name }
                        };
                        db.users.push(user);
                        saveDb(db);
                    }
                }

                if (!user) {
                    return sendJson(res, 400, { error: 'invalid_grant', error_description: 'Invalid login credentials', message: 'Invalid login credentials' });
                }

                const token = createLocalJwt(user);
                const userObj = {
                    id: user.id,
                    aud: 'authenticated',
                    role: 'authenticated',
                    email: user.email,
                    email_confirmed_at: '2026-01-01T00:00:00Z',
                    app_metadata: user.app_metadata || { provider: 'email', role: user.role },
                    user_metadata: user.user_metadata || { role: user.role },
                    created_at: '2026-01-01T00:00:00Z',
                    updated_at: new Date().toISOString()
                };

                return sendJson(res, 200, {
                    access_token: token,
                    token_type: 'bearer',
                    expires_in: 86400 * 7,
                    expires_at: Math.floor(Date.now() / 1000) + 86400 * 7,
                    refresh_token: 'local-refresh-' + user.id,
                    user: userObj
                });
            }

            if (grantType === 'refresh_token') {
                const refreshToken = String(body.refresh_token || '');
                const userId = refreshToken.replace('local-refresh-', '');
                const user = (db.users || []).find(u => u.id === userId) || (db.users || [])[0];
                const token = createLocalJwt(user);
                return sendJson(res, 200, {
                    access_token: token,
                    token_type: 'bearer',
                    expires_in: 86400 * 7,
                    expires_at: Math.floor(Date.now() / 1000) + 86400 * 7,
                    refresh_token: 'local-refresh-' + user.id,
                    user: {
                        id: user.id,
                        aud: 'authenticated',
                        role: 'authenticated',
                        email: user.email,
                        email_confirmed_at: '2026-01-01T00:00:00Z',
                        app_metadata: user.app_metadata || { provider: 'email', role: user.role },
                        user_metadata: user.user_metadata || { role: user.role }
                    }
                });
            }
        }

        if (pathname === '/auth/v1/user') {
            const claims = decodeJwtSub(req.headers['authorization']);
            const user = claims ? (db.users || []).find(u => u.id === claims.sub || u.email === claims.email) : (db.users || [])[0];
            if (!user) {
                return sendJson(res, 401, { message: 'Invalid token' });
            }
            if (req.method === 'PUT') {
                if (body.password) user.password = body.password;
                if (body.data) user.user_metadata = { ...(user.user_metadata || {}), ...body.data };
                saveDb(db);
            }
            return sendJson(res, 200, {
                id: user.id,
                aud: 'authenticated',
                role: 'authenticated',
                email: user.email,
                email_confirmed_at: '2026-01-01T00:00:00Z',
                app_metadata: user.app_metadata || { provider: 'email', role: user.role },
                user_metadata: user.user_metadata || { role: user.role }
            });
        }

        if (pathname === '/auth/v1/logout') {
            res.writeHead(204, { 'Access-Control-Allow-Origin': '*' });
            return res.end();
        }

        if (pathname === '/auth/v1/recover' || pathname === '/auth/v1/otp' || pathname === '/auth/v1/signup') {
            return sendJson(res, 200, { ok: true });
        }

        return sendJson(res, 200, {});
    }

    // 2. SUPABASE EDGE FUNCTIONS EMULATIE (/functions/v1/*)
    if (pathname.startsWith('/functions/v1/')) {
        const db = loadDb();
        const rawBody = await readRequestBody(req);
        let body = {};
        try {
            if (rawBody.length > 0) body = JSON.parse(rawBody.toString('utf8'));
        } catch (e) {}

        const fnName = pathname.replace('/functions/v1/', '');
        if (fnName === 'create-auth-account') {
            if (body.action === 'upsert-student') {
                const sp = { ...(body.metadata?.student || {}) };
                delete sp.start_date;
                delete sp.end_date;
                db.Students = db.Students || [];
                const idx = db.Students.findIndex(s =>
                    (sp.id && String(s.id) === String(sp.id)) ||
                    (sp.email && String(s.email || '').toLowerCase() === String(sp.email).toLowerCase()) ||
                    (sp.name && String(s.name || '').toLowerCase() === String(sp.name).toLowerCase())
                );
                if (idx >= 0) {
                    db.Students[idx] = { ...db.Students[idx], ...sp };
                    saveDb(db);
                    return sendJson(res, 200, { success: true, student: db.Students[idx] });
                } else {
                    const newStu = { id: sp.id || crypto.randomUUID(), stage_history: [], ...sp };
                    db.Students.push(newStu);
                    saveDb(db);
                    return sendJson(res, 200, { success: true, student: newStu });
                }
            }

            const email = String(body.email || '').trim().toLowerCase();
            const role = body.role || 'student';
            let user = (db.users || []).find(u => String(u.email || '').toLowerCase() === email);
            if (!user) {
                user = {
                    id: body.userId || crypto.randomUUID(),
                    email,
                    password: body.password || 'WelkomGHPC2026!',
                    role,
                    app_metadata: { provider: 'email', providers: ['email'], role },
                    user_metadata: { role, ...(body.user_metadata || {}) }
                };
                db.users.push(user);
            } else {
                if (body.password) user.password = body.password;
                user.role = role;
            }
            saveDb(db);
            return sendJson(res, 200, {
                success: true,
                user,
                actionLink: `http://localhost:${PORT}/reset-password.html`
            });
        }

        if (fnName === 'delete-auth-account') {
            const email = String(body.email || '').trim().toLowerCase();
            const userId = body.userId || body.id;
            db.users = (db.users || []).filter(u => {
                if (email && String(u.email || '').toLowerCase() === email) return false;
                if (userId && u.id === userId) return false;
                return true;
            });
            saveDb(db);
            return sendJson(res, 200, { success: true });
        }

        return sendJson(res, 200, { success: true });
    }

    // 3. SUPABASE STORAGE API (/storage/v1/*) VOOR PDF STAGEOVEREENKOMSTEN
    if (pathname.startsWith('/storage/v1/')) {
        // Public of geauthenticeerde object download/upload
        // Paden zoals: /storage/v1/object/public/<bucket>/<pad> of /storage/v1/object/<bucket>/<pad>
        const objMatch = pathname.match(/^\/storage\/v1\/object\/(?:public\/|authenticated\/|sign\/)?([^/]+)\/(.+)$/);
        if (objMatch) {
            const bucket = decodeURIComponent(objMatch[1]);
            const objectPath = decodeURIComponent(objMatch[2]);
            const fullDiskPath = path.join(STORAGE_DIR, bucket, objectPath);

            if (req.method === 'POST' || req.method === 'PUT') {
                const fileBytes = await readRequestBody(req);
                fs.mkdirSync(path.dirname(fullDiskPath), { recursive: true });
                fs.writeFileSync(fullDiskPath, fileBytes);
                return sendJson(res, 200, { Key: `${bucket}/${objectPath}`, Id: crypto.randomUUID() });
            }

            if (req.method === 'GET' || req.method === 'HEAD') {
                if (!fs.existsSync(fullDiskPath)) {
                    return sendJson(res, 404, { error: 'Not found', message: 'Bestand niet gevonden in lokale storage' });
                }
                const ext = path.extname(fullDiskPath).toLowerCase();
                const contentType = MIME_TYPES[ext] || 'application/octet-stream';
                const stat = fs.statSync(fullDiskPath);
                res.writeHead(200, {
                    'Content-Type': contentType,
                    'Content-Length': stat.size,
                    'Access-Control-Allow-Origin': '*',
                    'Cache-Control': 'no-cache'
                });
                if (req.method === 'HEAD') return res.end();
                return fs.createReadStream(fullDiskPath).pipe(res);
            }

            if (req.method === 'DELETE') {
                if (fs.existsSync(fullDiskPath)) fs.unlinkSync(fullDiskPath);
                return sendJson(res, 200, { message: 'Deleted' });
            }
        }

        return sendJson(res, 200, []);
    }

    // 4. SUPABASE POSTGREST DATABASE API (/rest/v1/*)
    if (pathname.startsWith('/rest/v1/')) {
        const db = loadDb();
        const rawTable = pathname.slice('/rest/v1/'.length).split('/')[0];
        if (!rawTable) return sendJson(res, 200, []);

        const tableName = resolveTableName(db, rawTable);
        const tableRows = db[tableName] || [];
        const acceptHeader = String(req.headers['accept'] || '');
        const wantsSingleObject = acceptHeader.includes('application/vnd.pgrst.object+json');

        if (req.method === 'GET' || req.method === 'HEAD') {
            const matched = filterRows(tableRows, parsedUrl.searchParams);
            if (wantsSingleObject) {
                if (matched.length === 0) {
                    return sendJson(res, 406, {
                        code: 'PGRST116',
                        details: 'The result contains 0 rows',
                        hint: null,
                        message: 'JSON object requested, multiple (or no) rows returned'
                    });
                }
                return sendJson(res, 200, matched[0]);
            }
            return sendJson(res, 200, matched, {
                'Content-Range': `0-${Math.max(0, matched.length - 1)}/${matched.length}`
            });
        }

        const rawBody = await readRequestBody(req);
        let payload = null;
        try {
            if (rawBody.length > 0) payload = JSON.parse(rawBody.toString('utf8'));
        } catch (e) {}

        if (req.method === 'POST') {
            const items = Array.isArray(payload) ? payload : (payload ? [payload] : []);
            const prefer = String(req.headers['prefer'] || '');
            const isUpsert = prefer.includes('resolution=merge-duplicates') || parsedUrl.searchParams.has('on_conflict');
            const onConflictCols = (parsedUrl.searchParams.get('on_conflict') || 'id').split(',').map(s => s.trim());

            const savedRows = [];
            for (const item of items) {
                let existingIdx = -1;
                if (isUpsert) {
                    existingIdx = tableRows.findIndex(r =>
                        onConflictCols.every(col => item[col] !== undefined && String(r[col]) === String(item[col]))
                    );
                } else if (item.id) {
                    existingIdx = tableRows.findIndex(r => String(r.id) === String(item.id));
                }

                if (existingIdx !== -1 && isUpsert) {
                    tableRows[existingIdx] = {
                        ...tableRows[existingIdx],
                        ...item,
                        updated_at: new Date().toISOString()
                    };
                    savedRows.push(tableRows[existingIdx]);
                } else {
                    const newRow = {
                        id: item.id || crypto.randomUUID(),
                        created_at: new Date().toISOString(),
                        ...item
                    };
                    tableRows.push(newRow);
                    savedRows.push(newRow);
                }
            }

            db[tableName] = tableRows;
            saveDb(db);

            if (wantsSingleObject) {
                return sendJson(res, 201, savedRows[0] || {});
            }
            return sendJson(res, 201, savedRows);
        }

        if (req.method === 'PATCH') {
            const matched = filterRows(tableRows, parsedUrl.searchParams);
            const updatedRows = [];
            for (const row of matched) {
                const idx = tableRows.indexOf(row);
                if (idx !== -1) {
                    tableRows[idx] = {
                        ...tableRows[idx],
                        ...(payload || {}),
                        updated_at: new Date().toISOString()
                    };
                    updatedRows.push(tableRows[idx]);
                }
            }
            db[tableName] = tableRows;
            saveDb(db);

            if (wantsSingleObject) {
                if (updatedRows.length === 0) {
                    return sendJson(res, 406, {
                        code: 'PGRST116',
                        details: 'The result contains 0 rows',
                        hint: null,
                        message: 'JSON object requested, multiple (or no) rows returned'
                    });
                }
                return sendJson(res, 200, updatedRows[0]);
            }
            return sendJson(res, 200, updatedRows);
        }

        if (req.method === 'DELETE') {
            const matched = new Set(filterRows(tableRows, parsedUrl.searchParams));
            const deletedRows = tableRows.filter(r => matched.has(r));
            db[tableName] = tableRows.filter(r => !matched.has(r));
            saveDb(db);

            if (wantsSingleObject) {
                return sendJson(res, 200, deletedRows[0] || {});
            }
            return sendJson(res, 200, deletedRows);
        }
    }

    // 5. STATISCHE BESTANDEN SERVEREN
    let reqPath = decodeURIComponent(pathname);
    if (reqPath === '/') reqPath = '/index.html';

    const filePath = path.join(ROOT_DIR, reqPath);
    if (!filePath.startsWith(ROOT_DIR)) {
        res.writeHead(403);
        return res.end('Forbidden');
    }

    if (fs.existsSync(filePath) && fs.statSync(filePath).isFile()) {
        const ext = path.extname(filePath).toLowerCase();
        const contentType = MIME_TYPES[ext] || 'application/octet-stream';
        res.writeHead(200, {
            'Content-Type': contentType,
            'Cache-Control': 'no-cache, no-store, must-revalidate'
        });
        return fs.createReadStream(filePath).pipe(res);
    }

    res.writeHead(404, { 'Content-Type': 'text/plain; charset=utf-8' });
    res.end('404 Niet gevonden: ' + reqPath);
});

server.listen(PORT, '127.0.0.1', () => {
    // Zorg dat de database bij eerste start direct klaarstaat
    loadDb();
    console.log(`\n============================================================`);
    console.log(`🧪 StageConnectie LOKALE PROEFOMGEVING draait!`);
    console.log(`🌐 Open in je browser: http://localhost:${PORT}`);
    console.log(`📂 Lokale database:    ${DB_FILE}`);
    console.log(`📂 Lokale PDF opslag:  ${STORAGE_DIR}`);
    console.log(`============================================================\n`);
});
