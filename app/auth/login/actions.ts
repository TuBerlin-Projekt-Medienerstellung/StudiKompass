"use server"      
import {createClient} from "@/lib/supabase/server";   
import {createAdminClient} from "@/lib/supabase/admin"
import {redirect} from "next/navigation";

export async function Identifier_Login(identifier: string, password: string){
    const supabase = await createClient();
    const identifier_t= identifier.trim()
    let loginEmail = identifier_t;

    if (!identifier.includes("@")) {
        const supabaseAdmin = createAdminClient() //I revoked anon, auth and public EXECUTE perms for the identifier username <-> email function, so I am using the service_role and a server-only key
        //-> no temp owner priviledges over sec definer and no public api access to look up identifiers/profiles
        const {data: fetchedEmail, error: rpcError} = await supabaseAdmin.rpc(
            "get_email_by_username",
            {passed_username: identifier_t}
        );
        if (rpcError || !fetchedEmail) {
            return {error: "Benutzerdaten sind falsch"};
        }
        loginEmail = fetchedEmail;
    }

    const {error: signInError} = await supabase.auth.signInWithPassword({
        email: loginEmail,
        password: password,
    });

    if (signInError) {
        const msg = signInError.message.toLowerCase();
            if (msg.includes("invalid login credentials")) {
            return { error: "Benutzerdaten sind falsch" };
            }
            if (msg.includes("email not confirmed")) {
            return { error: "Bitte bestätige zuerst deine E-Mail-Adresse" };
            }
            return { error: "Anmeldung fehlgeschlagen. Bitte versuche es erneut" };
        
    }redirect("/protected/settings");
}