import { Router, Request, Response, RequestHandler } from 'express';
import { VolgisticsClient } from 'volgistics-api-client';
import helpers from '../helpers';

const router = Router();

/** Authenticate request using bearer token */
const requireAuth: RequestHandler = (req, res, next) => {
    const auth = req.headers.authorization;
    if (typeof auth !== 'string') {
        res.status(401).json({ error: 'Request is missing authorization header' });
        return;
    }
    if (!helpers.auth.checkAuth(auth)) {
        res.status(403).json({ error: 'Unauthorized' });
        return;
    }
    next();
};

router.use(requireAuth);

const buildClient = async () => {
    const apiKey = process.env.API_KEY;
    if (!apiKey) {
        throw new Error('API_KEY environment variable is not set');
    }
    const client = new VolgisticsClient({
        orgId: process.env.ORG_ID!,
        apiKey,
    });
    await client.login({
        email: process.env.AUTH_EMAIL!,
        password: process.env.AUTH_PASSWORD!,
    });
    return client;
};

// GET /schedule — retrieve schedule entries
router.get('/', async (req: Request, res: Response) => {
    try {
        const client = await buildClient();
        const prefix = req.query.prefix ? (req.query.prefix as string) : undefined;

        const schedule = await client.getSchedule({
            date: new Date().toISOString(),
            prefix,
        });

        res.json({ schedule, count: schedule.length });
    } catch (error) {
        res.status(500).json({ error: (error as Error).message });
    }
});

// POST /schedule — add a volunteer shift
router.post('/', async (req: Request, res: Response) => {
    try {
        const client = await buildClient();
        const { jobNum, slotNum, from, to, slotNumbers } = req.body;

        if (!jobNum || !slotNum || !from || !to || !slotNumbers) {
            res.status(400).json({
                error: 'Missing required fields: jobNum, slotNum, from, to, slotNumbers',
            });
            return;
        }

        const result = await client.addScheduleEntry({
            jobNum,
            slotNum,
            from,
            to,
            slotNumbers,
            volNum: req.body.volNum,
            volCount: req.body.volCount,
        });

        res.json(result);
    } catch (error) {
        res.status(500).json({ error: (error as Error).message });
    }
});

// DELETE /schedule — remove a scheduled shift
router.delete('/', async (req: Request, res: Response) => {
    try {
        const client = await buildClient();
        const { date, fillNumbers } = req.body;

        if (!date || !fillNumbers || !Array.isArray(fillNumbers)) {
            res.status(400).json({
                error: 'Missing required fields: date (string) and fillNumbers (array)',
            });
            return;
        }

        const result = await client.deleteScheduleEntry({
            date,
            fillNumbers,
        });

        res.json(result);
    } catch (error) {
        res.status(500).json({ error: (error as Error).message });
    }
});

export default router;
