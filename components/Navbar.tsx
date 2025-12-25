"use client";

import { UserButton, useUser } from "@clerk/nextjs";
import Link from "next/link";

type variant = "primary" | "secondary";

type linkTypes = {
	id: number;
	path: string;
	text: string;
	variant: variant;
};

const links: linkTypes[] = [
	{
		id: 1,
		path: "/sign-in",
		text: "Sign in",
		variant: "primary",
	},
	{
		id: 2,
		path: "/sign-up",
		text: "Sign up",
		variant: "secondary",
	},
];

const baseStyles = "border px-4 py-1 rounded-md  cursor-pointer";

const variants: Record<variant, string> = {
	primary: "bg-black text-white hover:bg-neutral-800 transition",
	secondary: "border-neutral-900 hover:bg-neutral-100 text-neutral-800",
};

const Navbar = () => {
	const { user, isSignedIn } = useUser();

	return (
		<div className="p-5 border-b border-neutral-100 flex items-center gap-2 justify-between shadow-md">
			<div className="text-xl font-bold text-neutral-800">
				Clerk Authentication
			</div>
			{!isSignedIn ? (
				<div className="flex items-center gap-2 ">
					{links.map((link: linkTypes) => (
						<Link
							key={link.id}
							href={link.path}
							className={` ${baseStyles} ${
								variants[link.variant]
							}`}
						>
							{link.text}
						</Link>
					))}
				</div>
			) : (
				<div className="flex gap-2 items-center">
					<div className=" font-semibold text-neutral-800 text-sm">
						{user?.fullName}
					</div>
					<UserButton
						appearance={{
							elements: {
								avatarBox: {
									height: 36,
									width: 36,
								},
							},
						}}
					/>
				</div>
			)}
		</div>
	);
};

export default Navbar;
