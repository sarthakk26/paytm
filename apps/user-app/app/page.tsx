"use client";
import {Appbar} from "@repo/ui/src/Appbar"
import { signIn, signOut, useSession } from "next-auth/react";

export default function Page() {

  const session = useSession();
  return (
    <div>
      <Appbar onSignin={signIn} onSignout={signOut} user={session.data?.user}/>
    </div>
  );
}
