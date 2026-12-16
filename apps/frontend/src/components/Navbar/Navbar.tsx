import { NavLink } from "react-router-dom";
import {
    Show,
    SignInButton,
    UserButton
} from "@clerk/react";
import "./Navbar.css";

export function Navbar() {
    return (
        <nav className="navbar">
            <NavLink to="/employees">Employees</NavLink>
            <NavLink to="/organization">Organization</NavLink>

            <Show when="signed-out">
                <SignInButton>
                    <button type="button">Log In</button>
                </SignInButton>
            </Show>

            <Show when="signed-in">
                <UserButton />
            </Show>
        </nav>
    );
}
