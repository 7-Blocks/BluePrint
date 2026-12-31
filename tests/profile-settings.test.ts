import { describe, expect, it } from "vitest";
import {
  DEFAULT_USER_SETTINGS,
  createDefaultLocalPreviewSnapshot,
  extractProfileAndSettings,
  getInitials,
  isSafeHttpUrl,
  mergeUserMetadata,
  slugifyWorkspace,
  updateLocalPreviewSnapshot,
  updateMeSchema,
} from "../lib/profile-settings";

describe("profile-settings helpers", () => {
  it("validates http and https URLs only", () => {
    expect(isSafeHttpUrl("https://blueprint.7block.in")).toBe(true);
    expect(isSafeHttpUrl("http://localhost:3000/avatar.png")).toBe(true);
    expect(isSafeHttpUrl("javascript:alert(1)")).toBe(false);
    expect(isSafeHttpUrl("data:text/html,<script>")).toBe(false);
    expect(isSafeHttpUrl("not a url")).toBe(false);
  });

  it("slugifies workspace names safely", () => {
    expect(slugifyWorkspace("7Blocks Studio!")).toBe("7blocks-studio");
    expect(slugifyWorkspace("   ---   ")).toBe("workspace");
    expect(slugifyWorkspace("Alex & Co. Design")).toBe("alex-co-design");
  });

  it("keeps the base letter of accented characters in slugs", () => {
    expect(slugifyWorkspace("José's Workspace")).toBe("jose-s-workspace");
    expect(slugifyWorkspace("Zoë Café")).toBe("zoe-cafe");
  });

  it("computes initials from full name or email", () => {
    expect(getInitials("Alex Rivera", "alex@example.com")).toBe("AR");
    expect(getInitials("Radha", "radha@example.com")).toBe("RA");
    expect(getInitials("", "dev@example.com")).toBe("D");
    expect(getInitials(null, null)).toBe("U");
  });

  it("extracts defaults and existing metadata cleanly", () => {
    const empty = extractProfileAndSettings(undefined, "Alex Rivera");
    expect(empty.profile.accountType).toBe("freelancer");
    expect(empty.settings.workspace.name).toBe("Alex's Workspace");
    expect(empty.settings.workspace.slug).toBe("alex-s-workspace");
    expect(empty.settings.notifications.emailComments).toBe(true);

    const populated = extractProfileAndSettings({
      account_type: "agency",
      blueprint_profile: { organization: "7Blocks", bio: "Product studio" },
      blueprint_settings: {
        workspace: { name: "7Blocks", slug: "7blocks", defaultVisibility: "public" },
        appearance: { theme: "oled", compactDensity: true },
        notifications: { weeklyDigest: true },
      },
    });
    expect(populated.profile.accountType).toBe("agency");
    expect(populated.profile.organization).toBe("7Blocks");
    expect(populated.settings.workspace.defaultVisibility).toBe("public");
    expect(populated.settings.appearance.theme).toBe("oled");
    expect(populated.settings.appearance.compactDensity).toBe(true);
    expect(populated.settings.notifications.weeklyDigest).toBe(true);
    expect(populated.settings.editor).toEqual(DEFAULT_USER_SETTINGS.editor);
  });

  it("merges partial updates into user_metadata without dropping unrelated keys", () => {
    const merged = mergeUserMetadata(
      {
        custom_oauth_claim: "keep-me",
        account_type: "freelancer",
        blueprint_profile: { location: "Bengaluru", organization: "7Blocks" },
      },
      {
        fullName: "Radha Kalyani",
        avatarUrl: "https://example.com/avatar.png",
        profile: { accountType: "developer", roleTitle: "Frontend Engineer" },
        settings: { notifications: { weeklyDigest: true } },
      }
    );

    expect(merged.custom_oauth_claim).toBe("keep-me");
    expect(merged.full_name).toBe("Radha Kalyani");
    expect(merged.avatar_url).toBe("https://example.com/avatar.png");
    expect(merged.account_type).toBe("developer");

    const extracted = extractProfileAndSettings(merged, "Radha Kalyani");
    expect(extracted.profile.location).toBe("Bengaluru");
    expect(extracted.profile.organization).toBe("7Blocks");
    expect(extracted.profile.roleTitle).toBe("Frontend Engineer");
    expect(extracted.settings.notifications.weeklyDigest).toBe(true);
  });

  it("validates updateMeSchema payloads", () => {
    const ok = updateMeSchema.safeParse({
      fullName: "Alex Rivera",
      avatarUrl: "",
      profile: { website: "https://7block.in", bio: "Building visual specs." },
      settings: { workspace: { name: "Studio", slug: "studio-1" } },
    });
    expect(ok.success).toBe(true);

    const badUrl = updateMeSchema.safeParse({
      profile: { website: "javascript:alert(1)" },
    });
    expect(badUrl.success).toBe(false);

    const badSlug = updateMeSchema.safeParse({
      settings: { workspace: { slug: "Invalid Slug!" } },
    });
    expect(badSlug.success).toBe(false);
  });

  it("creates and updates local preview snapshots safely", () => {
    const initial = createDefaultLocalPreviewSnapshot();
    expect(initial.user.fullName).toBe("Alex Rivera");
    expect(initial.recentProjects.length).toBeGreaterThan(0);

    const updated = updateLocalPreviewSnapshot({
      fullName: "Radha Dintyala",
      profile: { organization: "7Blocks", location: "Hyderabad" },
      settings: { appearance: { theme: "oled" } },
    });
    expect(updated.user.fullName).toBe("Radha Dintyala");
    expect(updated.profile.organization).toBe("7Blocks");
    expect(updated.profile.location).toBe("Hyderabad");
    expect(updated.settings.appearance.theme).toBe("oled");
  });
});
