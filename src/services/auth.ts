import type { Context } from "hono";
import { auth } from "@/lib/auth";
import { findUserRole } from "./user";
import { decode, verify } from "hono/jwt";
import { createUser, getUserByEmail } from "@/repository/user";
import { updateFamilyMember } from "@/repository/family-member";
import { InvitationStatus, MemberStatus } from "@/entity/family-member";

export const authService = (c: Context) => auth.handler(c.req.raw);

export const authorizeUser = async (config: {
  roles: string[];
  familyId: string;
  userId: string;
}) => {
  const rolesInFamily = await findUserRole(config.userId, config.familyId);

  return config.roles.includes(rolesInFamily);
};

export const registerUserToFamily = async ({
  token,
  acceptance,
}: {
  token: string;
  acceptance: boolean;
}) => {
  const secret = process.env.JWT_SECRET || "xvrtK_98!@#$%^";

  try {
    const decoded = (await verify(token, secret)) as {
      email: string;
      familyId: string;
      familyMemberId: string;
    };

    if (!acceptance) {
      await updateFamilyMember(decoded.familyMemberId, {
        invitationStatus: InvitationStatus.REJECTED,
        invitationExpiry: undefined,
      });

      return "SUCCESS_REJECT_FAMILY";
    }

    const { email, familyId, familyMemberId } = decoded;

    const user = await getUserByEmail(email);

    if (user) {
      await updateFamilyMember(familyMemberId, {
        invitationStatus: InvitationStatus.ACCEPTED,
        memberStatus: MemberStatus.ACTIVE,
        invitationExpiry: undefined,
      });

      return "SUCCESS_JOIN_FAMILY";
    } else {
      await createUser({
        email,
        name: "",
        emailVerified: true,
        activeFamilyId: familyId,
        headOfFamilyId: null,
      });

      await updateFamilyMember(familyMemberId, {
        invitationStatus: InvitationStatus.ACCEPTED,
        invitationExpiry: undefined,
        memberStatus: MemberStatus.ACTIVE,
      });

      return "SUCCESS_REGISTER";
    }
  } catch (error) {
    if (error instanceof Error) {
      if (error.name === "JwtTokenExpired") {
        // if expired set the status to expired to notify father to reinvite or something
        const { payload } = decode(token);
        await updateFamilyMember(payload?.familyMemberId as string, {
          invitationStatus: InvitationStatus.EXPIRED,
          invitationExpiry: undefined,
        });
        throw new Error("TOKEN_EXPIRED");
      }
    }

    throw new Error("INVALID_TOKEN");
  }
};
