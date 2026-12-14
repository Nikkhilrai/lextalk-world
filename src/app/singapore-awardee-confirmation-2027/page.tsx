import { redirect } from "next/navigation";

// Awardee passes for every 2027 event now live on one page.
export default function SingaporeAwardeeConfirmationRedirect() {
    redirect("/awardee-confirmation-2027?event=singapore-2027");
}
