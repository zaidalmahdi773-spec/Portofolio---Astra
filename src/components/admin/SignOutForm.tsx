/** POST-form sign out (required by @freebuff/auth — never a bare link). */
export function SignOutForm({ returnTo = "/admin" }: { returnTo?: string }) {
  return (
    <form action="/auth/freebuff/signout" method="post">
      <input type="hidden" name="returnTo" value={returnTo} />
      <button type="submit" className="mt-1 inline-block text-fog-500 transition-colors hover:text-beam underline-offset-2 hover:underline">
        Sign out →
      </button>
    </form>
  );
}
