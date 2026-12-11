import { Award } from "lucide-react";

const awardees = [
    { name: "Vanishree Rao", organization: "Independent Practitioner", category: "Inspiring Independent Lawyer of the Year" },
    { name: "Adithya Ambrose", organization: "NKP Empire Ventures Pvt. Ltd.", category: "Emerging Legal Compliance Expert of the Year" },
    { name: "Adv. Anindita Pal", organization: "Fairaigle Legal & Consultancy LLP", category: "Leading Managing Partner in a Law Firm of the Year" },
    { name: "Sneha Bhawnani", organization: "Hinduja Group Limited", category: "Emerging In-House Counsel of the Year" },
    { name: "Ola Zein el dine Fayek", organization: "Aman International Debt Collecting LLC", category: "Leading Legal Adviser of the Year" },
    { name: "Dr. Richa Pathak", organization: "Maharashtra Chamber of Commerce, Industry and Agriculture", category: "Emerging Legal Expert of the Year" },
    { name: "Sucheta Burman", organization: "Zee Entertainment Enterprises Limited", category: "Inspiring In-House Counsel of the Year" },
    { name: "Adv. Shaili Muzoomdar", organization: "Divorce and Matrimonial Lawyer", category: "Leading Independent Lawyer of the Year" },
    { name: "Pranit Bag", organization: "Independent Counsel", category: "Leading Legal Counsel of the Year" },
    { name: "Adv. Subramanyam Yadav Daraboina", organization: "Prism Legal Associates", category: "Inspiring Independent Lawyer of the Year" },
    { name: "Ankita Choudhary", organization: "Nuvama Group", category: "Leading General Counsel of the Year" },
];

export function MumbaiAwardees() {
    return (
        <section id="awardees" aria-labelledby="mumbai-awardees-heading" className="scroll-mt-24 border-y border-amber-200/70 bg-amber-50/60 px-5 py-16 sm:px-8 md:py-20">
            <div className="mx-auto max-w-6xl">
                <div className="mb-10 text-center">
                    <p className="mb-3 flex flex-wrap items-center justify-center gap-2 text-xs font-bold uppercase tracking-[0.18em] text-amber-800">
                        <Award aria-hidden="true" className="h-4 w-4" />
                        Legal Honor Global Awards
                    </p>
                    <h2 id="mumbai-awardees-heading" className="font-serif text-3xl font-bold tracking-tight text-slate-950 sm:text-4xl lg:text-5xl">
                        Mumbai 2026 Awardees
                    </h2>
                    <p className="mt-3 text-base text-slate-600">Medal of Excellence recipients</p>
                </div>

                <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                    {awardees.map(({ name, organization, category }) => (
                        <li key={name} className="flex flex-col rounded-xl border border-amber-200/75 bg-white p-5 shadow-sm">
                            <h3 className="font-serif text-xl font-bold leading-snug text-slate-950">{name}</h3>
                            <p className="mb-4 mt-1 text-sm leading-relaxed text-slate-600">{organization}</p>
                            <p className="mt-auto border-t border-amber-100 pt-3 text-sm font-semibold leading-snug text-amber-800">{category}</p>
                        </li>
                    ))}
                </ul>
            </div>
        </section>
    );
}
