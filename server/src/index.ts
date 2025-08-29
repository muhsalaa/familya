import { Hono } from "hono";
import type { SessionType, UserType } from "@/lib/auth";
import { authMiddleware } from "@/middleware/auth";
import { corsMiddleware } from "@/middleware/cors";
import { csrfMiddleware } from "@/middleware/csrf";
import { languageMiddleware } from "@/middleware/language";
import { authRoutes } from "@/routes/auth";
import { familyRoutes } from "@/routes/family";
import { userRoutes } from "@/routes/user";
import { APP_CONSTANTS } from "@/configs/constants";

export const appBase = new Hono<{
  Variables: {
    user: UserType;
    session: SessionType;
  };
}>();

// for fun
appBase.get("/", (c) => {
  const randomString =
    "9FRsiD3q$^Zv)+%y?$wn0I,{O!ildiSFrsh=ma>Kl2ui_O<A$DG^D&2((5?e7Ge.3QZwm<ODa?0MYn^G$E8#8ouUd}irz..4n)-D)fcTXYvBSW[[GOh<Usw8e^LrE@u.Le#AdBlUd#/;ym!LN1Aj)zBYD]O_#V/&{in('A/a7wG;Kp[,]sx_z]yI6'_)?[Gyg}WrBen+1GE2jxpuhq]>$^N,P>U.',4pbdpGle(AE(auTx%$,ve5pJBdp()}M7J#C%<eN_owK]2Gi5'K{!ztVMGEfXqg#kD*pfu(a(L;:1Tj_@ENb<48(HkxlvBggf7l-FI$[%we;>kEv!ouYJ(^dNYU6+k[z<2R9TOzHmXj%6'IiH6'eKNYY?F_+yJBSh+nE-D%Z-ZCxb}e)X5AM:f0_t'SX@&g}1lueAj<QHH{3/#ZXw_!r?T%1T}Jj:=_l@cfiuS3ipYc[6Z{iP;8iH*G7-B/[013yHb^DyMMa}_V-'LC*+*'p3^*";
  return c.text(randomString);
});

const app = appBase.basePath(APP_CONSTANTS.API_BASE_PATH);

// middleware
app.use("*", csrfMiddleware);
app.use("*", corsMiddleware);
app.use("*", languageMiddleware);
app.use("*", authMiddleware);

// routes
app.route("/auth", authRoutes);
app.route("/user", userRoutes);
app.route("/family", familyRoutes);

export default app;
