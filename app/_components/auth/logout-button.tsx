import { logout } from "@/app/actions/auth.actions";

export default function LogoutButton() {
    return(
        <form action={logout}>
            <button type="submit" className="border px-4 py-2">
                Logout
            </button>
        </form>
    )
}