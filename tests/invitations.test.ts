import { describe, expect, it } from "vitest";
import { invitationBlockReason } from "../lib/invitations";

const NOW = new Date("2026-12-26T12:00:00.000Z");
const FUTURE = new Date("2026-12-27T12:00:00.000Z");
const PAST = new Date("2026-12-25T12:00:00.000Z");

describe("invitationBlockReason", () => {
  it("returns null for a valid pending invitation", () => {
    expect(
      invitationBlockReason(
        { invitedEmail: "alice@example.com", expiresAt: FUTURE, acceptedAt: null },
        "alice@example.com",
        NOW,
      ),
    ).toBeNull();
  });

  it("matches emails ignoring case and surrounding whitespace", () => {
    expect(
      invitationBlockReason(
        { invitedEmail: "  Alice@Example.com ", expiresAt: FUTURE.toISOString(), acceptedAt: null },
        "alice@example.com  ",
        NOW,
      ),
    ).toBeNull();
  });

  it("returns accepted when acceptedAt is set", () => {
    expect(
      invitationBlockReason(
        { invitedEmail: "alice@example.com", expiresAt: PAST, acceptedAt: NOW },
        "alice@example.com",
        NOW,
      ),
    ).toBe("accepted");
  });

  it("returns expired when expiresAt is in the past", () => {
    expect(
      invitationBlockReason(
        { invitedEmail: "alice@example.com", expiresAt: PAST, acceptedAt: null },
        "alice@example.com",
        NOW,
      ),
    ).toBe("expired");
  });

  it("returns email_mismatch when invitedEmail differs from userEmail", () => {
    expect(
      invitationBlockReason(
        { invitedEmail: "alice@example.com", expiresAt: FUTURE, acceptedAt: null },
        "bob@example.com",
        NOW,
      ),
    ).toBe("email_mismatch");
  });
});