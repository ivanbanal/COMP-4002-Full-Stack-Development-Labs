import { NavLink } from "react-router-dom";
import {
    SignedIn,
    SignedOut,
    SignInButton,
    UserButton
} from "@clerk/clerk-react";
import "./Navbar.css";

export function Navbar() {
    return (
        <nav className="navbar">
            <NavLink to="/employees">Employees</NavLink>
            <NavLink to="/organization">Organization</NavLink>

            <SignedOut>
                <SignInButton mode="modal">
                    <button type="button">Log In</button>
                </SignInButton>
            </SignedOut>

            <SignedIn>
                <UserButton />
            </SignedIn>
        </nav>
    );
}
