import { redirect } from "next/navigation";

// Awardee passes for every 2027 event now live on one page.
export default function MalaysiaAwardeeConfirmationRedirect() {
    redirect("/awardee-confirmation-2027?event=malaysia-2027");
}
