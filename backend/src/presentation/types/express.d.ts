export {};
declare global { namespace Express { interface Request { reviewer?: { id: string }; } } }
