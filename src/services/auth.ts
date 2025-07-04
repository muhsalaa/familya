import type { Context } from "hono";
import { auth } from "@/lib/auth";
import { findUserRole } from "./user";
import { decode, verify } from "hono/jwt";
import { createUser, getUserByEmail } from "@/repository/user";
import {
  getFamilyMemberById,
  updateFamilyMember,
} from "@/repository/family-member";
import { getFamily } from "@/repository/family";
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

    const family = await getFamily(decoded.familyId);

    if (!acceptance) {
      await updateFamilyMember(decoded.familyMemberId, {
        invitationStatus: InvitationStatus.REJECTED,
        invitationExpiry: undefined,
      });

      return {
        status: "SUCCESS_REJECT_FAMILY",
        familyName: family?.familyName || "",
      };
    }

    const { email, familyId, familyMemberId } = decoded;

    const familyMember = await getFamilyMemberById(familyMemberId);

    if (
      !familyMember ||
      familyMember.invitationStatus !== InvitationStatus.PENDING
    ) {
      throw new Error("FAMILY_MEMBER_NOT_FOUND");
    }

    const user = await getUserByEmail(email);

    if (user) {
      await updateFamilyMember(familyMemberId, {
        invitationStatus: InvitationStatus.ACCEPTED,
        memberStatus: MemberStatus.ACTIVE,
        invitationExpiry: undefined,
      });

      return {
        status: "SUCCESS_JOIN_FAMILY",
        familyName: family?.familyName || "",
      };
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

      return {
        status: "SUCCESS_REGISTER",
        familyName: family?.familyName || "",
      };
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
