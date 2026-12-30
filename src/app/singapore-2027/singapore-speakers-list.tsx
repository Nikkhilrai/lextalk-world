"use client";

import { useState } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { X, Mic } from "lucide-react";

export interface Speaker {
    name: string;
    title: string;
    image?: string;
    bio?: string;
    badge?: string;
    isGuestOfHonor?: boolean;
    isCentred?: boolean;
}

const IMG = "https://res.cloudinary.com/djagw0s4d/image/upload/c_limit,f_auto,q_auto,w_800";

export const speakers: Speaker[] = [
    {
        name: "Raghvendra Verma",
        title: "Partner, AMADI | Chairman, ICSI Middle East DIFC NPIO Dubai",
        image: "/Singapore-2027/Speaker-images/raghvendra-verma.jpg",
        bio: `A distinguished legal executive and corporate strategist with over 25 years of unparalleled expertise across the Middle East, Africa, and Asia-Pacific. Based in Dubai, he serves as a Board Member and Chairman of the ICSI Middle East DIFC NPIO Dubai, and is a GRC, M&A, and privacy expert and author. He has a proven track record steering global legal operations, executing complex cross-border M&A, and establishing robust corporate governance frameworks, working closely with corporate boards and promoters to drive compliant, high-stakes global expansion.

He currently serves as Partner at AMADI, a leading legal and corporate advisory firm in the UAE and Africa. His achievements include directing seamless acquisitions across jurisdictions including Egypt, South Africa, Dubai, Cyprus, Mauritius, Kenya, Nigeria, Tanzania, and Mozambique, and delivering legal and strategic oversight across the IT/ITES, BPO, healthcare, telecommunications infrastructure, mining, and customer services sectors. His competencies span board and shareholder relations, corporate restructuring, cross-border acquisitions, licensing, joint ventures, due diligence, corporate governance, risk management, cybersecurity, privacy and data protection, commercial contracting, litigation, and employment law.

He is a member of the Chartered Institute for Securities & Investment (CISI) and a Certified CIPP/E of the IAPP, a law graduate and distinguished member of the ICSI, and Editor of Corporate Governance Magazine. His accolades include the Champion of Governance Award (Kenya), recognition among the 50 Best Legal Falcons, Best In-House Legal Team (Middle East), and the 50 Best Corporate Governance Professional and Global Achiever Awards. He is also a mental well-being advocate, organising stress-elimination courses under the Art of Living initiative across India, the UAE, and Africa, and leads community service and food distribution initiatives for underprivileged communities in Kenya and Nigeria.`,
    },
    {
        name: "Sanil Khatri",
        title: "Partner, Wilson Sonsini Goodrich & Rosati",
        image: "/Singapore-2027/Speaker-images/sanil-khatri.jpg",
        bio: `Sanil Khatri is a partner in the Singapore office of Wilson Sonsini Goodrich & Rosati and a member of the firm's data, privacy, and cybersecurity practice. He advises multinational companies and high-growth start-ups on the legal issues where data, technology, and regulation intersect across Asia Pacific. His practice spans cross-border data governance and compliance, regulatory inquiries and investigations, cybersecurity and incident response, AI and emerging technology, and the data protection aspects of commercial transactions.

Sanil designs and implements data protection programs that harmonise APAC requirements with global frameworks such as the GDPR and U.S. state laws, builds incident response playbooks, and manages cross-border data breaches from start to finish. He also counsels clients on generative AI products, AI governance, cloud adoption, and data centre operations, and handles technology outsourcing, SaaS and platform agreements, and regulatory and IP work on M&A and private equity transactions involving technology targets.

Sanil is dual-qualified to practise in Australia and as a Singapore Registered Foreign Practitioner, and holds the Certified Information Privacy Professional/Asia (CIPP/A) designation. He has been recognised as a "Next Generation Partner" by Legal 500 Asia Pacific and a "Rising Star" by IP Stars.`,
    },
    {
        name: "Jishnu Nair",
        title: "Counsel, ASEAN Compliance Officer, IBM",
        image: `${IMG}/v1791365134/lextalk/singapore-speakers/jishnu-nair`,
        bio: `Jishnu Nair is Counsel and ASEAN Market Strategic Advisor at IBM, with experience across regulatory law, compliance, privacy, AI and cybersecurity. He advises on complex legal and regulatory matters across ASEAN and APAC, with a focus on emerging technology, risk and compliance. Jishnu brings a practical perspective on navigating evolving regulations while enabling responsible technology adoption.`,
    },
    {
        name: "Ram Kumar Poornachandran",
        title: "Senior Partner, AZB & Partners",
        image: "/Singapore-2027/Speaker-images/ram-kumar-poornachandran.jpg",
        bio: `Ram Kumar Poornachandran is a Senior Partner at AZB & Partners with nearly two decades of experience. He advises multinationals, technology companies and Indian digital platforms on competition law, AI governance and data regulation. Ram is an IAPP-certified AI Governance Professional and a Non-Governmental Advisor to the Competition Commission of India, and served as a special member of the Ministry of Corporate Affairs’ Committee on Digital Competition Law. He holds an LL.M. (National University of Singapore) and a postgraduate diploma in competition economics (King’s College London), and is ranked by Chambers, The Legal 500, Benchmark Litigation, Asialaw and Lexology Index.`,
    },
    {
        name: "Pranav Rai",
        title: "Legal Counsel, Hitachi Energy",
        image: `${IMG}/v1791365136/lextalk/singapore-speakers/pranav-rai`,
        bio: `Pranav Rai is Legal Counsel at Hitachi Energy, specialising in technology and commercial contracts, with a focus on AI governance and emerging technology. As an AIGP-certified professional, he brings a practical perspective to the legal, regulatory, and governance challenges associated with AI adoption. His experience sits at the intersection of law, technology, and business, with a particular interest in helping organisations navigate evolving AI requirements while enabling responsible innovation.`,
    },
    {
        name: "Rishi Ganiswaran",
        title: "Group Data Protection Officer, Frasers Property Group",
        image: `${IMG}/v1791365138/lextalk/singapore-speakers/rishi-ganiswaran`,
        bio: `Rishi Ganiswaran is a senior legal and privacy leader with around 16 years of experience across energy, infrastructure and technology sectors. He holds degrees in Law and Electrical Engineering, along with a Master's in Digital Economy specialising in data protection, data governance, AI governance, legal tech and fintech. Called to the Singapore Bar and admitted as a solicitor in New South Wales, Australia, Rishi has held senior Head of Legal and Chief Privacy Officer roles, advising multinational organisations across commercial, regulatory, privacy, cybersecurity and technology matters.`,
    },
    {
        name: "Lyn Lee",
        title: "Head of Group Legal, OCBC Bank",
        image: `${IMG}/v1791365738/lextalk/singapore-speakers/lyn-lee`,
        bio: `Lyn Lee is Head of Group Legal at OCBC Bank, overseeing legal advisory and support across its businesses, as well as the bank's Data Privacy Office. She has extensive experience in treasury and investment banking law and has worked in Singapore's banking industry since 2006. Lyn is an IBF Fellow, former Co-Chair of the ISDA Legal and Regulatory Committee, and a P.R.I.M.E. Finance Expert. She also serves as an independent non-executive director of DTCC Singapore.`,
    },
    {
        name: "Shelly Kohli",
        title: "Director Legal, APAC, The HEINEKEN Company",
        image: `${IMG}/v1791365140/lextalk/singapore-speakers/shelly-kohli`,
        bio: `Shelly Kohli is a senior corporate lawyer with over 20 years of experience across private practice and in-house leadership roles with leading global corporations. Dual-qualified in India and New York, she specialises in commercial transactions, litigation, intellectual property, privacy, regulatory compliance and corporate matters. She previously served as Head Legal for Beauty, Personal Care, Home Care and Privacy at Hindustan Unilever. Shelly currently leads the Legal and Compliance function at United Breweries Limited and is part of its Executive Management team, advising the Board and senior leadership on strategic legal, regulatory and compliance matters.`,
    },
    {
        name: "Prem Kumar",
        title: "Director, Head of Ethics & Compliance, India and South East Asia, Takeda",
        image: `${IMG}/v1791365142/lextalk/singapore-speakers/prem-kumar`,
        bio: `Prem Kumar is a global Ethics & Compliance leader with extensive experience in governance, risk management and investigations across multiple regions. He has advised Boards and senior leadership on ethical culture, compliance transformation and risk-based decision-making. Prem has led over 100 complex investigations, forensic reviews and risk assessments, with expertise in cross-border investigations, remediation and AI-enabled risk monitoring. His industry experience spans pharmaceuticals, healthcare, financial services, telecom, oil & gas and manufacturing, helping organisations strengthen integrity, reduce compliance risks and build sustainable business environments.`,
    },
    {
        name: "Subramanyam Yadav Daraboina",
        title: "Special Public Prosecutor, Enforcement Directorate | Founder & Managing Partner, Prism Legal Associates",
        image: "/mumbai-2026/Mumbai_Speakers/Subramanyam Yadav Daraboina.png",
        bio: `Subramanyam Yadav Daraboina is the Founder and Managing Partner of Prism Legal Associates and a Special Public Prosecutor for India’s Enforcement Directorate. He has more than 26 years of legal experience and practises before the Supreme Court of India, the High Court of Telangana and courts across Hyderabad and Secunderabad. His practice spans constitutional, corporate, administrative, civil and criminal law.`,
    },
    {
        name: "Prerna Gandhi",
        title: "Associate General Counsel and Director, Amazon Consumer, Singapore",
        image: `${IMG}/v1791365144/lextalk/singapore-speakers/prerna-gandhi`,
        bio: `Prerna Gandhi is Associate General Counsel and Director at Amazon Consumer, Singapore, where she leads the legal function for the Singapore Consumer business. She advises senior leadership on legal strategy, risk management and regulatory matters across e-commerce operations. Her expertise spans privacy, competition, payments, consumer protection and product safety, with experience engaging regulators and supporting customer-centric business initiatives while ensuring compliance with evolving legal requirements.`,
    },
    {
        name: "Zhanna Krekoten",
        title: "Region Head APAC SpeakUp Office, Novartis",
        image: `${IMG}/v1791365734/lextalk/singapore-speakers/zhanna-krekoten`,
        bio: `Zhanna Krekoten is Region Head, APAC SpeakUp Office at Novartis, with expertise in compliance, governance, investigations, risk management and business ethics. She works across APAC to strengthen ethical culture, accountability and effective SpeakUp programs.`,
    },
    {
        name: "Animesh Ballabh",
        title: "Senior Compliance Director - Asia Pacific, ADM (Archer Daniels Midland Company)",
        image: `${IMG}/v1791365736/lextalk/singapore-speakers/animesh-ballabh`,
        bio: `A compliance and ethics specialist and corporate lawyer with extensive experience across Asia Pacific, the Indian Subcontinent and the Middle East. A CFE and CCEP-I professional, with expertise in compliance, anti-corruption, fraud, internal investigations, legal advisory and third-party risk. Currently heading the Compliance function for Asia Pacific and Indian Subcontinent at ADM.`,
    },
    {
        name: "Lokesh Gangadhar",
        title: "Senior Manager Legal Counsel, Dell Technologies",
        image: `${IMG}/v1791365739/lextalk/singapore-speakers/lokesh-gangadhar`,
        bio: `Lokesh Gangadhar is a senior legal professional at Dell Technologies, serving as Senior Managing Legal Counsel for APJC. He brings extensive experience in corporate and commercial law, supporting technology businesses across the Asia Pacific and Japan region. His expertise includes legal advisory, commercial transactions, contracts, technology and business operations.`,
    },
    {
        name: "Soumava Chatterjee",
        title: "Director & Assistant General Counsel, Bank of America",
        image: `${IMG}/v1791462456/lextalk/singapore-speakers/soumava-chatterjee`,
        bio: `Soumava Chatterjee leads legal strategy for Bank of America's APAC infrastructure credit platform, advising on complex cross-border financings supporting energy transition and digital infrastructure across Southeast Asia. Dual-qualified in India and Australia, he specialises in renewables, digital and core infrastructure financings. He works closely with senior leadership and deal teams to manage legal and regulatory risk, structure transactions and support growth across emerging markets. Soumava is also recognised as an APAC thought leader on energy transition and infrastructure credit.`,
    },
    {
        name: "Mekhla Basu",
        title: "Regional Compliance Officer, ByteDance",
        image: `${IMG}/v1791462457/lextalk/singapore-speakers/mekhla-basu`,
        bio: `Mekhla Basu is a senior legal and compliance executive with over 20 years of experience across APAC, EMEA and emerging markets. She has led global legal strategies, compliance programmes and complex cross-border M&A across technology, digital media, healthcare and industrial sectors. Her experience includes leadership roles at ByteDance, Intel, IBM and GE Healthcare. She advises C-suite leaders and boards on corporate governance, regulatory risk, business strategy and legal operations.`,
    },
    {
        name: "Faizan Gul",
        title: "Director & Head of Risk Compliance & ESG, Telenor",
        image: `${IMG}/v1791541511/lextalk/singapore-speakers/faizan-gul`,
        bio: `A seasoned Risk, Compliance and ESG leader with 16 years of telecom experience and 14 years in governance, risk and control. He leads third-party and supply chain risk, ESG, information security, compliance and business continuity for a global Nordic telecom group. His expertise spans enterprise risk management, supply chain resilience, risk intelligence, sustainability, and Board-level reporting. He focuses on strengthening organisational resilience, integrating risk disciplines, improving supplier oversight, and translating complex operational and regulatory challenges into actionable business strategies.

Faizan brings extensive GRC experience from roles within and outside Telenor. In Telenor Procurement, he has led the development of the third-party and supply-chain risk capability, introducing risk-based supplier due diligence, stronger supply-chain risk management and AI-enabled monitoring. He has also led responses to geopolitical disruption, semiconductor shortages, tariffs and trade restrictions.`,
    },
    {
        name: "Ravi Chincholkar",
        title: "Regional Lead for Capital Markets Regulatory Change and Oversight, Northern Trust",
        image: `${IMG}/v1791867201/lextalk/singapore-speakers/ravi-chincholkar`,
        bio: `Ravi Chincholkar is a regulatory change, risk and oversight professional with 26 years of banking experience, including 18 years focused on regulatory change, risk and controls. He specialises in regulatory horizon scanning, impact assessments, regulatory reporting, remediation and compliance assurance across APAC. Ravi works closely with Legal, Compliance and business teams on regulatory interpretation and governance. He holds PMP, Scrum Master, Compliance and AI Governance certifications, with a techno-functional background from IIT Bombay, and regularly speaks on emerging regulatory themes and AI governance.`,
    },
    {
        name: "Matteo Spadacini",
        title: "Group Head of Risk Management & Compliance, bolttech",
        image: `${IMG}/v1791867203/lextalk/singapore-speakers/matteo-spadacini`,
        bio: `Matteo Spadacini is Group Head of Risk & Compliance at bolttech, bringing extensive experience in risk management, regulatory compliance, and financial services. Previously, he served as Regional Head of Compliance at Generali Asia and held a financial services consulting role at PwC. His expertise spans corporate governance, compliance strategy, and risk oversight across international markets. Matteo holds a Master of Science in Finance from Bocconi University and has completed a leadership development programme at IMD Business School.`,
    },
    {
        name: "Kalindee Mehta",
        title: "Senior Vice President & Regional General Counsel - Asia Pacific and China, SAP",
        image: `${IMG}/v1791895308/lextalk/singapore-speakers/kalindee-mehta`,
        bio: `Kalindee Mehta is the Regional General Counsel and Corporate Secretary for SAP Asia Pacific and Japan, bringing around 20 years of legal and business experience across the technology, manufacturing, FMCG and investment banking sectors. She has held roles at leading organisations, including SAP, GE, Pernod Ricard, Credit Suisse and Lehman Brothers. Her expertise spans commercial transactions, corporate governance, competition law, employment law, privacy, data protection, cybersecurity and intellectual property. She also engages with regulators and contributes to public policy discussions on emerging technologies, digital transformation and responsible business practices.`,
    },
    {
        name: "Carolina Sacerdote",
        title: "Head of Compliance, Legal & Data Protection, Zenyum",
        image: `${IMG}/v1791895310/lextalk/singapore-speakers/carolina-sacerdote`,
        bio: `Carolina Sacerdote leads legal and compliance initiatives across the Asia-Pacific region at Zenyum, supporting the company's mission to transform the dental industry through technology. She brings strong expertise in corporate, commercial, consumer and technology law, with experience navigating complex regulatory environments and advising on legal risks associated with innovative products. Previously, she worked at Amazon, where she advised on commercial transactions for EU Digital's Devices, Alexa and Books businesses. Her experience combines legal strategy, regulatory compliance and cross-functional collaboration to support responsible innovation and business growth.`,
    },
    {
        name: "Jennifer Ong",
        title: "Head of Legal and Compliance, Tolaram Group & Maitri Asset Management",
        image: `${IMG}/v1792133003/lextalk/singapore-speakers/jennifer-ong`,
        bio: `Jennifer Ong is Head of Legal and Compliance for both Tolaram Group and Maitri Asset Management, with extensive experience in corporate governance, legal and regulatory compliance, and cross-border commercial transactions. She has held senior legal leadership roles at FLS Group, Legend Group, and Food Empire Holdings, advising businesses on complex legal and operational matters across multiple jurisdictions. Her expertise includes board advisory, enterprise risk management, dispute resolution, and international supply chains. Jennifer brings a practical, business-oriented perspective to legal oversight, accountability, and governance, helping organisations navigate regulatory complexity and manage risk effectively.`,
    },
    {
        name: "Jayaprakash Thiyagarajan",
        title: "Chief Legal and Government Relations Officer, Prudential Singapore",
        image: `${IMG}/v1792065329/lextalk/singapore-speakers/jayaprakash-thiyagarajan`,
        bio: `Jayaprakash Thiyagarajan is the Chief Legal and Government Relations Officer at Prudential Assurance Company Singapore. He brings senior leadership experience in legal affairs, corporate governance, regulatory engagement, and government relations within the financial services sector. His role involves navigating complex regulatory environments, supporting business strategy, and engaging with stakeholders on legal and policy matters. Jayaprakash’s professional perspective spans legal oversight, risk management, and regulatory compliance, making him a valuable contributor to discussions on governance, accountability, and responsible enterprise decision-making.`,
    },
    {
        name: "Daniel Lim",
        title: "Head of Compliance, Lorum Technologies",
        image: `${IMG}/v1792582219/lextalk/singapore-speakers/daniel-lim`,
        bio: `Daniel Lim has nearly 25 years of experience in legal and compliance, including close to three years as Head of Legal and Compliance at HL Bank Singapore, where he oversees the bank\u2019s legal and compliance matters, ensuring regulatory adherence and operational integrity. His expertise spans corporate law, company secretarial matters, and contract negotiation. Previously, at Maybank and Daiwa Securities, he supported regulatory compliance across securities and financial services and contributed to developing robust compliance frameworks. As a Certified Anti-Money Laundering Specialist (CAMS), he brings specialised knowledge of anti-money laundering and financial crime prevention. His professional focus is on helping organisations achieve their strategic objectives while upholding strong legal, regulatory, and ethical standards in banking and financial services.`,
    },
    {
        name: "Dr. Martin Leo",
        title: "Chief Risk Officer, National University of Singapore (NUS)",
        image: `${IMG}/v1792582221/lextalk/singapore-speakers/martin-leo`,
        bio: `Dr Martin Leo is the Chief Risk Officer at the National University of Singapore (NUS), where he oversees Enterprise Risk Management and Compliance. He has close to three decades of leadership experience spanning financial services and higher education, with expertise in enterprise risk, operational resilience, governance, compliance, and strategic risk. Prior to joining NUS, Dr Martin held regional risk leadership roles at leading global financial institutions including Citibank, ING, Morgan Stanley, and State Street Bank. Throughout his career, he has led large-scale risk transformation initiatives, strengthened governance frameworks, and enhanced organisational resilience across diverse business environments. Dr Martin also serves as an Adjunct Professor in the Department of Finance at SP Jain School of Global Management. A frequent speaker and published author, he shares insights on enterprise risk, emerging technologies, AI governance, operational resilience, and the future of risk management. He holds the Financial Risk Manager (FRM), Certified Information Systems Security Professional (CISSP), and Certified ESG Analyst (CESGA) professional certifications.`,
    },
    {
        name: "Prasanna Subramanian",
        title: "Principal AI Transformation Lead, Mercedes-Benz Singapore",
        image: `${IMG}/v1792582222/lextalk/singapore-speakers/prasanna-subramanian`,
        bio: `Prasanna Subramanian is a Principal AI Transformation Lead at Mercedes-Benz Asia Pacific, with over 18 years of experience in technology, innovation, and digital transformation. His expertise spans Enterprise AI Transformation, Agentic AI, AI Governance, and AI Security, with a focus on building responsible, scalable, and business-driven AI solutions. He is also an active contributor to OWASP initiatives on Agentic AI security and governance. Prasanna is passionate about combining human potential with AI intelligence to drive meaningful enterprise transformation.`,
    },
    {
        name: "Ajay Kumar",
        title: "Regional Strategic Advisor & vCISO, Asia Pacific, Google",
        image: `${IMG}/v1793192645/lextalk/singapore-speakers/ajay-kumar`,
        bio: `With over 26 years of corporate experience, he serves as a Regional Strategic Advisor and vCISO for Google Cloud in Asia Pacific, advising C-suite executives and Boards on cybersecurity, AI governance, cyber risk, and digital transformation. He previously held senior leadership and General Management roles with P&L responsibility. As a Board Member and Chair of specialized groups at ISACA Singapore Chapter, he contributes to industry thought leadership across cybersecurity, AI, quantum technologies, and operational technology security.`,
    },
    {
        name: "Justus Chua",
        title: "Head of Legal & Compliance, ASEAN, Korea, Australia & New Zealand, Boehringer Ingelheim Singapore Pte Ltd",
        image: `${IMG}/v1793192649/lextalk/singapore-speakers/justus-chua`,
        bio: `Justus Chua is an experienced Head of Legal & Compliance in Asia, with a strong background in the chemicals and pharmaceuticals industries. His expertise includes legal compliance, arbitration, corporate law, intellectual property, and employment law. He focuses on aligning legal and compliance functions with business objectives through effective business partnering, risk management, and regulatory oversight, supporting organizations in navigating complex legal environments and achieving sustainable business outcomes across the region.`,
    },
    {
        name: "Ayushi Kapoor",
        title: "Regulatory Counsel, Google",
        image: `${IMG}/v1793614052/lextalk/singapore-speakers/ayushi-kapoor`,
        bio: `Ayushi Kapoor is a seasoned legal professional with extensive experience in navigating the intersection of law, technology, and corporate governance. Currently serving as Regulatory Counsel at Google, she specializes in managing complex regulatory landscapes and cross-border legal challenges within the fast-evolving technology sector. Her expertise spans technology law, AI governance, enforcement risks, and compliance. She holds an AIGP certification from IAPP and has significant experience in regulatory strategy, stakeholder management, and designing and implementing compliance frameworks.`,
    },
    {
        name: "Rishiraj Singh",
        title: "Executive Director, Head of AI & Data Risk Governance, United Overseas Bank Limited",
        image: "/Singapore-2027/Speaker-images/Rishiraj%20Singh.png",
        bio: `Rishiraj Singh leads UOB\u2019s Enterprise AI & Data Risk Governance function within Group Risk Management, driving the strategy and implementation of governance frameworks for responsible AI and data adoption. He oversees AI risk assessments, Responsible AI, data governance, data quality, AI inventory and BCBS 239 initiatives. He advises senior management and executive committees on AI and data risk, regulatory compliance and risk appetite, while strengthening accountability, control effectiveness and enterprise-wide risk transparency to enable sustainable innovation.`,
    },
    {
        name: "Advocate Ananya De Das",
        title: "Advocate | Mediator | Civil & Corporate Legal Consultant | Senior Partner, The Midas Touché Law N Order",
        image: "/Singapore-2027/Speaker-images/ananya-de-das.jpg",
        bio: `Ananya De Das is a distinguished legal professional with over 26 years of experience, enrolled as an Advocate in February 2000. An alumna of the University of Calcutta, she holds LL.B., LL.M. (Family Law) and a Postgraduate Diploma in Journalism and Mass Communication.

Practising primarily before the Calcutta High Court, with professional engagements in Karnataka, her expertise spans civil, criminal, constitutional, corporate, banking, property and matrimonial law, commercial transactions and institutional legal advisory.

As Senior Partner at The Midas Touché Law N Order, she has represented leading corporate and government institutions, including TCG Refineries, WBIDC, KMDA, SBI, PNB, IFCI and CESC. She has also served as Head of Legal Departments at Bengal NRI Complex Limited and Sun Constructions.

Her international experience includes four years in inter-country adoption assignments across the United States and Sweden (1995–1998). A trained and certified Mediator, she handled 136 mediations in three months in 2026 and advocates technology and AI-enabled dispute resolution.

Her achievements include 387 property registrations within four months, successful recovery of 100% of defalcated funds in an institutional assignment, several reported judgments and service as an External POSH Committee Member.

Her vision: To integrate advocacy, mediation, corporate strategy and technological innovation to make justice more accessible, efficient and meaningful, guided by integrity, empathy and client-centred solutions.`,
    },
    {
        name: "David Len",
        title: "Head of IT Legal Services APAC, DHL Express",
        image: "/Singapore-2027/Speaker-images/david-len.jpg",
        bio: `David Len is the Head of IT Legal Services, APAC at DHL Express, where he focuses on the intersection of legal services, technology and digital transformation. He brings expertise in navigating technology-related legal matters, supporting regional business operations, and addressing the evolving legal and regulatory challenges associated with digital innovation. His role involves working across legal and technology functions to support business objectives, manage legal risks and enable responsible technology adoption across the Asia-Pacific region.`,
    },
    {
        name: "Sam Liyanage",
        title: "Group DPO / Regulatory, Legal & Sustainability Affairs, SAM Holdings",
        image: "/Singapore-2027/Speaker-images/sam-liyanage.jpg",
        bio: `Sam Liyanage, LL.M. — Global Data Privacy, AI, Cyber, Governance & Regulatory Leader

Sam Liyanage is a global data privacy, governance and regulatory professional with more than 14 years of experience navigating complex privacy and regulatory environments across the Asia-Pacific, Europe, the UK and the US. His work sits at the intersection of data privacy, cybersecurity, technology, regulatory compliance and digital trust, with a particular focus on helping organisations translate evolving regulatory requirements into practical and resilient governance frameworks.

Sam brings extensive experience advising and working with organisations on privacy governance, data protection compliance, cross-border data transfers, healthcare data, third-party risk, data governance, cybersecurity risk and emerging technologies.

Sam currently serves as Group Data Protection Officer and leads Sustainability & Regulatory Affairs for Singapore Institute of Advanced Medicine (SAM) Holdings. In this capacity, he engages with senior management and the Board on data protection, regulatory and enterprise risk matters.

A strong advocate for practical, risk-based privacy governance, Sam is particularly interested in the rapidly evolving relationship between privacy, cybersecurity, artificial intelligence and regulatory enforcement. He regularly shares insights on how organisations can build trust, strengthen accountability and remain agile in an increasingly complex global regulatory landscape.

He holds an LL.M. in International Business Law from Birmingham City University, a Bachelor's degree in Digital Business from University College Dublin, and an Advanced Diploma in Data Privacy from Singapore Management University. Sam is a regular speaker and contributor at professional forums on data privacy, cybersecurity, governance, regulatory compliance and emerging technologies.`,
    },
    {
        name: "Anand Sashidharan",
        title: "Group General Counsel, Synergy Marine Group",
        image: "/Singapore-2027/Speaker-images/anand-sashidharan.jpg",
        bio: `A seasoned commercial lawyer with 24 years of legal experience, he has represented clients before the Supreme Court of India, various High Courts, tribunals and quasi-judicial authorities. He has served as Director and Judicial Member of the International Judicial Commission of the Fédération Internationale de Motocyclisme since 2011. He has also advised the Consulates General of Japan and Germany in Chennai and served on the National Stock Exchange’s panel of arbitrators. As former General Counsel of Synergy Marine Group, he led high-value mergers and acquisitions and managed legal matters for approximately 75 companies, representing multinational corporations in complex commercial, maritime and criminal litigation.`,
    },
    {
        name: "Lily Tsen",
        title: "Group General Counsel, StorHub Self Storage",
        image: "/Singapore-2027/Speaker-images/lily-tsen.jpg",
        bio: `A dynamic General Counsel and business leader with 20 years of experience advising Fortune 500 companies across M&A, corporate governance, compliance, and risk management. Experienced in leading multi-billion-dollar transactions and cross-functional teams across APAC. A multiple-time Legal 500 GC Powerlist honouree for Southeast Asia and Green Southeast Asia, recognised for commercial acumen, regulatory expertise, and strategic leadership. Passionate about legal innovation, sustainability, and fostering diversity, equity, and inclusion.`,
    },
    {
        name: "Jatin Badiani",
        title: "Director, Head of Regulatory Change & Governance Asia, Treasury & Trade Solutions, Citibank",
        image: "/Singapore-2027/Speaker-images/jatin-badiani.jpg",
        bio: `Jatin Badiani is a senior banking professional with over 25 years of industry experience. He serves as Head of Regulatory Change and Governance for Treasury and Trade Solutions Asia at Citibank Singapore, overseeing regional governance and collaborating with senior stakeholders across Asia. Previously, he held key roles at Deutsche Bank, Standard Chartered Bank, and JPMorgan. His expertise spans regulatory strategy, technology, payments, compliance, cloud adoption, tokenization, and artificial intelligence. He also contributes to industry thought leadership through co-authored white papers and publications.`,
    },
    {
        name: "Akanksha Arora",
        title: "Chief Product & Brand Officer, Rainmaker",
        image: "/Singapore-2027/Speaker-images/akanksha-arora.jpg",
        bio: `Akanksha Arora is the Chief Product & Brand Officer at Rainmaker, where she oversees legal operations and leads the design of enterprise compliance, governance, and workplace culture solutions across India and international markets. She works closely with leadership teams across legal, technology, HR, and business functions to translate regulatory requirements, including data protection and privacy (DPDP and GDPR), governance, and ethics, into practical, accountable operational frameworks.

An alumna of Gujarat National Law University, Akanksha began her career as a legal practitioner and dispute resolution professional handling commercial, regulatory, intellectual property, and cybercrime matters. This enforcement-first foundation shapes her approach to technology and data governance as a core risk and accountability discipline rather than a paper exercise. She is a licensed Certified Cyber Crime Investigator and Digital Evidence Analyst. Prior to Rainmaker, she founded LexQuest Foundation, a New Delhi-based law and public policy think tank, where she collaborated with Ministries, senior government officials, and NITI Aayog on legislative and governance frameworks.`,
    },
];

export default function SingaporeSpeakersList() {
    const [selectedSpeaker, setSelectedSpeaker] = useState<Speaker | null>(null);

    return (
        <section className="relative py-20 lg:py-28 overflow-hidden bg-[#F7F6F3]">
            {/* Subtle structured background — fine linen texture */}
            <div className="absolute inset-0 pointer-events-none">
                <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[350px] bg-amber-100/25 rounded-full blur-[140px]" />
                {/* Very subtle vertical pinstripe - evokes legal formal stationery */}
                <div
                    className="absolute inset-0 opacity-[0.04]"
                    style={{
                        backgroundImage: `repeating-linear-gradient(90deg, #1e293b 0px, #1e293b 1px, transparent 1px, transparent 80px)`,
                    }}
                />
            </div>

            <div className="container mx-auto px-4 max-w-6xl relative z-10">

                {/* Section Title — formal, structured */}
                <motion.div
                    initial={{ opacity: 0, y: -20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6 }}
                    className="text-center mb-16 lg:mb-20"
                >
                    <p className="text-[10px] md:text-[11px] font-semibold uppercase tracking-[0.4em] text-slate-400 mb-4">
                        Singapore 2027 · Conference Faculty
                    </p>
                    <h2 className="text-4xl md:text-5xl lg:text-[50px] font-serif font-bold text-slate-900 tracking-tight">
                        Our Speakers
                    </h2>
                    {/* Formal double rule */}
                    <div className="mt-5 flex justify-center items-center gap-0">
                        <div className="flex flex-col items-center gap-[3px]">
                            <div className="w-16 h-[1px] bg-slate-300" />
                            <div className="w-10 h-[1px] bg-amber-500/70" />
                        </div>
                    </div>
                    <p className="mt-5 text-[13px] md:text-sm text-slate-500 font-normal max-w-lg mx-auto leading-relaxed italic">
                        Senior leaders shaping AI governance, legal strategy, cybersecurity, privacy and digital trust across Asia Pacific.
                    </p>
                </motion.div>

                {speakers.length > 0 ? (
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-x-8 gap-y-16">
                        {speakers.map((speaker, idx) => (
                            <motion.div
                                key={idx}
                                initial={{ opacity: 0, y: 30 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true, margin: "-50px" }}
                                transition={{ duration: 0.5, delay: idx * 0.06 }}
                                className={`group h-full ${(speaker.isGuestOfHonor || speaker.isCentred) ? "sm:col-span-2 lg:col-span-4" : ""} ${speaker.bio ? "cursor-pointer" : ""}`}
                                onClick={() => speaker.bio && setSelectedSpeaker(speaker)}
                            >
                                <div className={`relative h-full flex flex-col items-center text-center transition-transform duration-500 group-hover:-translate-y-1.5 ${(speaker.isGuestOfHonor || speaker.isCentred) ? "max-w-xs mx-auto" : ""}`}>
                                    {/* Portrait — square frame, full-bleed crop, no outer gap */}
                                    <div className="relative mb-5 w-full max-w-[280px]">
                                        <div className="relative w-full aspect-square overflow-hidden bg-slate-100 rounded-lg shadow-[0_18px_40px_-18px_rgba(15,23,42,0.35)] group-hover:shadow-[0_28px_60px_-20px_rgba(180,120,20,0.35)] transition-shadow duration-500 ring-1 ring-slate-200 group-hover:ring-2 group-hover:ring-amber-400/60">
                                            {speaker.image ? (
                                                <Image
                                                    src={speaker.image}
                                                    alt={speaker.name}
                                                    fill
                                                    unoptimized
                                                    sizes="(max-width: 640px) 90vw, (max-width: 1024px) 45vw, 280px"
                                                    className="object-cover object-top transition-transform duration-700 ease-out group-hover:scale-[1.04]"
                                                />
                                            ) : (
                                                <div className="absolute inset-0 flex items-center justify-center bg-slate-50">
                                                    <span className="text-4xl font-serif font-bold text-amber-500/20">{speaker.name.charAt(0)}</span>
                                                </div>
                                            )}
                                            {/* Soft vignette for depth */}
                                            <div className="absolute inset-0 bg-gradient-to-t from-slate-900/25 via-transparent to-transparent opacity-40 group-hover:opacity-100 transition-opacity duration-500" />
                                            {/* Gold sheen sweep on hover */}
                                            <div className="absolute inset-0 -translate-x-full group-hover:translate-x-full transition-transform duration-1000 ease-in-out bg-gradient-to-r from-transparent via-amber-100/20 to-transparent skew-x-12 pointer-events-none" />
                                        </div>

                                        {/* Bottom amber accent line */}
                                        <div className="absolute -bottom-2 left-1/2 -translate-x-1/2 w-10 group-hover:w-16 h-[3px] bg-gradient-to-r from-amber-400 to-amber-600 rounded-full shadow-sm transition-all duration-500" />
                                    </div>

                                    {/* Text content — flex-1 so every card bottom-aligns */}
                                    <div className="pt-1 flex-1 flex flex-col items-center w-full max-w-[280px]">
                                        <h3 className="text-lg md:text-xl font-serif font-bold text-slate-900 mb-2 leading-snug group-hover:text-amber-700 transition-colors duration-300 tracking-tight">
                                            {speaker.name}
                                        </h3>

                                        {speaker.title && (
                                            <p className="text-[11px] md:text-[12px] font-semibold text-slate-500 group-hover:text-slate-600 transition-colors duration-300 uppercase tracking-[0.14em] leading-relaxed line-clamp-3">
                                                {speaker.title}
                                            </p>
                                        )}

                                        {speaker.bio && (
                                            <div className="mt-auto pt-4 flex items-center gap-2 text-amber-600 opacity-0 group-hover:opacity-100 transition-all duration-500 translate-y-2 group-hover:translate-y-0">
                                                <span className="text-[10px] font-bold uppercase tracking-widest">View Biography</span>
                                                <div className="w-4 h-px bg-amber-600" />
                                            </div>
                                        )}
                                    </div>
                                </div>
                            </motion.div>
                        ))}
                    </div>
                ) : (
                    <div className="text-center py-16">
                        <div className="w-16 h-16 rounded-full mx-auto mb-4 flex items-center justify-center bg-amber-50">
                            <Mic className="w-7 h-7 text-amber-600/50" />
                        </div>
                        <h3 className="text-lg font-bold text-slate-900">Speaker lineup coming soon</h3>
                        <p className="text-slate-400 text-sm mt-2">Check back shortly to meet the faculty for Singapore 2027.</p>
                    </div>
                )}

            </div>

            {/* Biography Modal */}
            <AnimatePresence>
                {selectedSpeaker && (
                    <div className="fixed inset-0 z-[100000] flex items-center justify-center p-4">
                        <motion.div
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            exit={{ opacity: 0 }}
                            onClick={() => setSelectedSpeaker(null)}
                            className="absolute inset-0 bg-slate-900/40 backdrop-blur-sm"
                        />
                        <motion.div
                            initial={{ opacity: 0, scale: 0.95, y: 20 }}
                            animate={{ opacity: 1, scale: 1, y: 0 }}
                            exit={{ opacity: 0, scale: 0.95, y: 20 }}
                            className="relative w-full max-w-2xl max-h-[90vh] overflow-hidden bg-white rounded-2xl shadow-2xl flex flex-col"
                        >
                            {/* Close button */}
                            <button
                                onClick={() => setSelectedSpeaker(null)}
                                className="absolute top-4 right-4 p-2 rounded-full bg-slate-100 text-slate-500 hover:bg-amber-100 hover:text-amber-600 transition-colors z-10"
                            >
                                <X className="w-5 h-5" />
                            </button>

                            {/* Modal Content */}
                            <div className="overflow-y-auto p-6 md:p-10">
                                <div className="flex flex-col md:flex-row gap-8 items-start">
                                    <div className="relative w-24 h-24 md:w-32 md:h-32 rounded-full overflow-hidden ring-4 ring-slate-50 shrink-0 mx-auto md:mx-0 bg-slate-100">
                                        {selectedSpeaker.image ? (
                                            <Image
                                                src={selectedSpeaker.image}
                                                alt={selectedSpeaker.name}
                                                fill
                                                unoptimized
                                                className="object-cover object-top"
                                            />
                                        ) : (
                                            <div className="absolute inset-0 flex items-center justify-center">
                                                <span className="text-3xl font-serif font-bold text-amber-500/25">{selectedSpeaker.name.charAt(0)}</span>
                                            </div>
                                        )}
                                    </div>
                                    <div className="flex-1 text-center md:text-left">
                                        <h2 className="text-2xl md:text-3xl font-serif font-bold text-slate-900 mb-2">
                                            {selectedSpeaker.name}
                                        </h2>
                                        <p className="text-sm md:text-base font-medium text-amber-600 uppercase tracking-wider mb-6">
                                            {selectedSpeaker.title}
                                        </p>
                                        <div className="w-12 h-[2px] bg-slate-200 mb-8 mx-auto md:mx-0" />
                                    </div>
                                </div>

                                <div className="space-y-6 text-slate-600 text-sm md:text-base leading-relaxed font-light">
                                    {selectedSpeaker.bio?.split('\n\n').map((paragraph, i) => (
                                        <p key={i}>{paragraph}</p>
                                    ))}
                                </div>
                            </div>

                            {/* Footer / Accent */}
                            <div className="h-1.5 w-full bg-gradient-to-r from-amber-200 via-amber-500 to-amber-200" />
                        </motion.div>
                    </div>
                )}
            </AnimatePresence>
        </section>
    );
}
