export const MUMBAI_ATTENDEE_TOTAL = 170;
const availableProfiles = 117;

const profiles = [
    {
        category: "Heads of Legal, Vice Presidents, and Legal Directors",
        designations: "Head of Legal, Executive Vice President Legal, Vice President Legal, Assistant Vice President Legal, Managing Counsel, Senior Director Legal",
        share: 22,
    },
    {
        category: "Legal Technology, Arbitration Institutions, and Business Leaders",
        designations: "Chief Executive Officer, Founder, Managing Director, Regional Arbitration Head, Government Advisor, Legal Tech Growth Leader",
        share: 18,
    },
    {
        category: "General Counsels and Chief Legal Officers",
        designations: "Group General Counsel, Global General Counsel, Regional General Counsel, Associate General Counsel, Chief Legal Officer",
        share: 17,
    },
    {
        category: "In-House Legal Counsel and Legal Managers",
        designations: "Senior Legal Counsel, Senior Group Legal Counsel, Lead Counsel, Associate Counsel, Legal Attorney, Legal Manager",
        share: 15,
    },
    {
        category: "Compliance, Governance, Privacy, and Company Secretaries",
        designations: "Chief Compliance Officer, Global Data Privacy Officer, Ethics and Compliance Head, Company Secretary, Regulatory Compliance Leader",
        share: 14,
    },
    {
        category: "Law Firm Founders, Managing Partners, and Partners",
        designations: "Founder and Managing Partner, Co-Managing Partner, Partner, Associate Partner",
        share: 8,
    },
    {
        category: "Independent Advocates, Prosecutors, and Law Firm Associates",
        designations: "Independent Practitioner, Advocate, Barrister, Special Public Prosecutor, Law Firm Associate",
        share: 6,
    },
];

const totalShare = profiles.reduce((total, { share }) => total + share, 0);

export function MumbaiAttendeeProfile() {
    return (
        <section aria-labelledby="mumbai-attendee-profile-heading">
            <h2 id="mumbai-attendee-profile-heading" className="font-serif text-2xl font-bold text-slate-900 md:text-3xl">
                Mumbai 2026 Attendee Profile
            </h2>
            <p id="mumbai-attendee-profile-basis" className="mb-6 mt-3 text-sm leading-relaxed text-slate-600 sm:text-base">
                <strong className="font-semibold text-slate-900">{MUMBAI_ATTENDEE_TOTAL} total attendees.</strong>{" "}
                The percentage breakdown is based on {availableProfiles} available attendee profiles.
            </p>

            <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white">
                <table aria-labelledby="mumbai-attendee-profile-heading" aria-describedby="mumbai-attendee-profile-basis" className="w-full text-left text-sm leading-relaxed">
                    <thead className="border-b border-slate-200 bg-slate-100 text-slate-900">
                        <tr>
                            <th scope="col" className="px-4 py-3 font-semibold md:w-[36%]">Professional profile</th>
                            <th scope="col" className="hidden px-4 py-3 font-semibold md:table-cell">Key designations represented</th>
                            <th scope="col" className="w-20 px-4 py-3 text-right font-semibold">Share</th>
                        </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-200">
                        {profiles.map(({ category, designations, share }) => (
                            <tr key={category}>
                                <th scope="row" className="px-4 py-4 align-top font-semibold text-slate-900">
                                    {category}
                                    <span className="mt-1.5 block font-normal text-slate-600 md:hidden">{designations}</span>
                                </th>
                                <td className="hidden px-4 py-4 align-top text-slate-600 md:table-cell">{designations}</td>
                                <td className="px-4 py-4 text-right align-top font-bold tabular-nums text-amber-800">{share}%</td>
                            </tr>
                        ))}
                    </tbody>
                    <tfoot className="border-t border-slate-200 bg-amber-50 font-semibold text-slate-900">
                        <tr>
                            <th scope="row" className="px-4 py-3">Total</th>
                            <td className="hidden md:table-cell" />
                            <td className="px-4 py-3 text-right tabular-nums">{totalShare}%</td>
                        </tr>
                    </tfoot>
                </table>
            </div>
        </section>
    );
}
