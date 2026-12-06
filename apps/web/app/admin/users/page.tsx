import { adminUsers } from "@/lib/server/services";
import {
  PageHeader,
  Input,
  Select,
  Button,
  Table,
  Badge,
  Pagination,
  Alert,
} from "@thinktrace/ui";
import { paginationSchema } from "@thinktrace/shared";
export default async function Page({
  searchParams,
}: {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}) {
  const raw = await searchParams;
  const parsed = paginationSchema.safeParse(raw);
  if (!parsed.success)
    return (
      <Alert>
        Invalid search filters. <a href="/admin/users">Reset filters</a>
      </Alert>
    );
  const p = parsed.data;
  const result = await adminUsers(p);
  return (
    <>
      <PageHeader
        title="User directory"
        description={`${result.total} matching accounts. Only safe account summaries are shown.`}
      />
      <form className="roadmap-filters">
        <Input
          aria-label="Search users"
          name="q"
          defaultValue={p.q}
          placeholder="Search name or email"
          maxLength={100}
        />
        <Select aria-label="Role" name="role" defaultValue={p.role}>
          <option value="all">All roles</option>
          <option value="user">Learner</option>
          <option value="admin">Admin</option>
        </Select>
        <Select
          aria-label="Verification status"
          name="verified"
          defaultValue={p.verified}
        >
          <option value="all">All verification states</option>
          <option value="yes">Verified</option>
          <option value="no">Unverified</option>
        </Select>
        <Select
          aria-label="Onboarding status"
          name="onboarded"
          defaultValue={p.onboarded}
        >
          <option value="all">All onboarding states</option>
          <option value="yes">Completed</option>
          <option value="no">Incomplete</option>
        </Select>
        <Button>Apply filters</Button>
      </form>
      <Table>
        <thead>
          <tr>
            <th>Name</th>
            <th>Email</th>
            <th>Role</th>
            <th>Verified</th>
            <th>Onboarding</th>
            <th>Registered</th>
          </tr>
        </thead>
        <tbody>
          {result.rows.map((u) => (
            <tr key={u.id}>
              <td>{u.name}</td>
              <td>{u.email}</td>
              <td>
                <Badge>{u.role === "admin" ? "Admin" : "Learner"}</Badge>
              </td>
              <td>{u.emailVerified ? "Yes" : "No"}</td>
              <td>{u.onboardedAt ? "Complete" : "Incomplete"}</td>
              <td>{u.createdAt.toISOString().slice(0, 10)}</td>
            </tr>
          ))}
          {!result.rows.length && (
            <tr>
              <td colSpan={6}>No users match these filters.</td>
            </tr>
          )}
        </tbody>
      </Table>
      <Pagination
        page={p.page}
        total={result.total}
        base={`/admin/users?${new URLSearchParams({ q: p.q, role: p.role, verified: p.verified, onboarded: p.onboarded })}`}
      />
    </>
  );
}
