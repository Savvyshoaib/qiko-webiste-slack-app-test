import { NOT_ADMIN_ERR_MSG, UNAUTHED_ERR_MSG } from '@shared/const';
import { initTRPC, TRPCError } from "@trpc/server";
import superjson from "superjson";
import type { TrpcContext } from "./context";

const t = initTRPC.context<TrpcContext>().create({
  transformer: superjson,
});

export const router = t.router;
export const publicProcedure = t.procedure;

const requireUser = t.middleware(async opts => {
  const { ctx, next } = opts;

  if (!ctx.user) {
    throw new TRPCError({ code: "UNAUTHORIZED", message: UNAUTHED_ERR_MSG });
  }

  return next({
    ctx: {
      ...ctx,
      user: ctx.user,
    },
  });
});

export const protectedProcedure = t.procedure.use(requireUser);

export const adminProcedure = t.procedure.use(
  t.middleware(async opts => {
    const { ctx, next } = opts;

    if (!ctx.user || ctx.user.role !== 'admin') {
      throw new TRPCError({ code: "FORBIDDEN", message: NOT_ADMIN_ERR_MSG });
    }

    return next({
      ctx: {
        ...ctx,
        user: ctx.user,
      },
    });
  }),
);

// Procedure that accepts both OAuth admins and localStorage admin sessions
export const dashboardProcedure = t.procedure.use(
  t.middleware(async opts => {
    const { ctx, next } = opts;

    // Check if user is OAuth admin
    if (ctx.user && ctx.user.role === 'admin') {
      return next({
        ctx: {
          ...ctx,
          user: ctx.user,
        },
      });
    }

    // Check if request has admin session header (from localStorage)
    // Note: Express lowercases header names
    const adminSession = ctx.req?.headers['x-admin-session'] || ctx.req?.headers['X-Admin-Session'];
    console.log('[Dashboard] Checking headers:', { hasReq: !!ctx.req, adminSessionHeader: adminSession });
    
    if (adminSession) {
      console.log('[Dashboard] Admin session from header recognized');
      return next({
        ctx: {
          ...ctx,
          isAdminSession: true,
        },
      });
    }

    console.log('[Dashboard] No admin access - throwing FORBIDDEN');
    throw new TRPCError({ code: "FORBIDDEN", message: NOT_ADMIN_ERR_MSG });
  }),
);
