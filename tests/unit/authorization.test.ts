import assert from "node:assert/strict";
import test from "node:test";
import {
  authorizeOwnerIdentity,
  canReadArchiveRecord,
  canWriteArchive,
} from "../../lib/auth/owner-policy";

const owner = {
  email: "owner@example.com",
  displayName: "Owner",
  fullName: "Owner",
};

test("anonymous and non-owner identities cannot write", () => {
  assert.equal(canWriteArchive(null, owner.email), false);
  assert.equal(
    canWriteArchive({ ...owner, email: "reader@example.com" }, owner.email),
    false,
  );
  const anonymous = authorizeOwnerIdentity(null, owner.email);
  const nonOwner = authorizeOwnerIdentity(
    { ...owner, email: "reader@example.com" },
    owner.email,
  );
  assert.equal(anonymous.ok, false);
  assert.equal(nonOwner.ok, false);
  if (!anonymous.ok) assert.equal(anonymous.status, 401);
  if (!nonOwner.ok) assert.equal(nonOwner.status, 403);
});

test("configured owner comparison is trimmed and case-insensitive", () => {
  assert.equal(
    canWriteArchive(
      { ...owner, email: " OWNER@EXAMPLE.COM " },
      "owner@example.com",
    ),
    true,
  );
});

test("missing owner configuration fails closed", () => {
  const result = authorizeOwnerIdentity(owner, "");
  assert.equal(result.ok, false);
  assert.equal(result.status, 503);
});

test("draft is not publicly readable while published content is", () => {
  assert.equal(canReadArchiveRecord(false), false);
  assert.equal(canReadArchiveRecord(true), true);
});
