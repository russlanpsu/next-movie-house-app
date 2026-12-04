import { logout } from "@/app/actions"
import { signIn, signOut } from "@/lib/auth/auth"

export function SignIn({ provider }: { provider?: string }) {
  return (
    <form
      action={async () => {
        "use server"
        await signIn(provider)
      }}
    >
      <button className="bg-neutral-700 text-white p-2 rounded-md">
        Sign In with {provider}
      </button>
    </form>
  )
}

export function SignOut() {
  return (
    <form
      action={async () => {
        "use server"
        // await signOut()
        await logout();
      }}
      className="w-full"
    >
      <button className="bg-neutral-700 text-white p-2 rounded-md cursor-pointer">
        Sign Out
      </button>
    </form>
  )
}