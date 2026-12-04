# Alabama: research notes

Read on 2026-12-04 for `src/data/states/alabama.json` (status: draft). Every page below was fetched with plain `curl` (default user agent) and read as text. No archived copies, mirrors or third-party sites were used.

Each fact lists: the fact as we state it, the exact quote, the source URL, and the date read. Source ids match `sources` in the JSON.

## Pages we could not read (for the owner or lead to open in a browser)

| Page | What happened | What it would settle |
|---|---|---|
| Code of Alabama on the Legislature's site. `https://alison.legislature.state.al.us/code-of-alabama` redirects to `https://alaleg.gov/code-of-alabama?section=...` | JavaScript-only. The server returns the site shell with no statute text, which the page loads in the browser from `https://alaleg.gov/graphql`. We didn't call the API directly (rule 8: don't get around blocks). Tried `?section=40-14A-22`. | Title 10A, Chapter 5A (LLC law): whether an operating agreement is required, who may be a registered agent (10A-1-5.31 and nearby), name reservation term (10A-1-5.11 to 5.15). Section 40-14A-22 and Act 2022-252 text (business privilege tax minimum and exemption). |
| `https://arc-sos.state.al.us/CGI/CORPNAME.MBR/INPUT` (SOS business entity search), plus the SOS legislative act search on the same host | Connection timed out on port 443, twice (75 s, then 30 s). | That the business search URL works. The text of Act 2022-252 (the SOS act search covers acts from 1999 on). |
| `https://www.sos.alabama.gov/business-entities/start-business` ("How to Start or Dissolve a Business") | HTTP 403, page text: "You are not authorized to access this page." | Possibly processing times or name reservation term. |
| `https://www.revenue.alabama.gov/wp-content/uploads/2026/10/BPT-NFR-Affidavit-of-Minimum-Tax-Exemption-10-26.pdf` | Encrypted PDF. Our text extractor needs an extra library to open it, so we didn't read it. Not cited. | Exact name and content of the affidavit (see "Conflicts" below). |

## Conflicts and loose ends between official sources

1. **Online name reservation price.** The live online filing page says "$28.00 for Non-Subscribers" and "$27.00 with yearly subscription" (al-sos-online-fees), and the 2021 SOS fee sheet says "Online – (print immediately) $28.00" (al-sos-be-fees-2021). The domestic name reservation form (page 3) still says "Non-subscribers pay $27.75 with a credit card" (al-sos-name-reservation-form), and the renewal form says the same. **We use $28**, the live portal price.
2. **Two versions of the LLC formation form.** The LLCs page links `/sites/default/files/2022-09/DomesticLLCFormation.pdf`; the Business Forms page links `/sites/default/files/2026-03/DomesticLLCFormation.pdf`. Both footers read "LLC Cert of Formation - 10/2022". The only text difference: the 2022-09 file says "You may use Professional or Series before Limited Liability Company or LLC (or PLLC or SLLC) if they apply", and the 2026-03 file says "You may use Professional before Limited Liability Company or LLC (or PLLC) if applicable". **We cite the 2026-03 file.**
3. **Two SOS fee schedules.** The site menu links the full "Fee Schedule" PDF (revised through August 23, 2023). The Business Forms page links "Business Entities Division Fees" effective January 1, 2021. The statutory amounts match; only the 2021 sheet lists online prices. **We cite the 2023 schedule for statutory fees and the 2021 sheet only for online prices.**
4. **What ADOR calls Form PPT.** The BPT page links it as "Form PPT: Alabama Business Privilege Tax Return and Annual Report for Pass Through Entities Only", and the FAQ says LLCs file a "Business Privilege Tax Return and Annual Report". The 2026 form itself is titled "Alabama Business Privilege Tax Return". Either way it goes to the Department of Revenue, not the Secretary of State. We call it "Business Privilege Tax (Form PPT)".
5. **Affidavit name.** The Certificate of Compliance FAQ text says "Form BPT-Exempt Affidavit of Minimum Tax Exemption"; its link says "Form BPT-NFR Affidavit of Minimum Tax Exemption". We use "Form BPT-NFR", which matches the file name.
6. **Exemption wording.** The BPT page and the 2026 forms say tax of "$100 or less" is exempt and needs no return. The FAQ says an entity "who would otherwise be subject to the minimum tax due shall be exempt", and the 2026 instructions call the minimum "the minimum tax of one hundred dollars ($100)". These agree once the minimum is $100, so we treat them as consistent.

## Not found or not settled (value set by inference or left out)

- **Formation processing time by mail:** no official page we could read states one. Left out.
- **Expedited formation:** no official page we could read offers one (the only SOS "expedite" fee is for UCC searches). `expedite` left empty.
- **How long a first name reservation lasts:** not stated on any form we read. The renewal form gives "a one year renewal". `duration` left out.
- **Can a member be the LLC's own registered agent?** No page says so directly. The forms say the agent may be an "individual or entity" and "must be located in Alabama", with an Alabama street address. We set `canBeOwnAgent: true` "if you're located in Alabama and have an Alabama street address" as an **inference**. Check against 10A-1-5.31 in a browser.
- **Operating agreement required by statute?** Couldn't read Title 10A, Chapter 5A. The SOS lists only a name reservation and a Certificate of Formation as the documents needed to create an entity, and no operating agreement is filed. We set `requiredByStatute: false` as **unconfirmed against the statute**.
- **Annual report with the Secretary of State:** no LLC-specific sentence says "LLCs don't file one". The evidence: the SOS fee schedule lists an annual report fee only for corporations, the LLC section lists none, and the SOS says corporations no longer have to file one either.

---

## Agency and online filing

**Agency is the Alabama Secretary of State, Business Entities Division.**
- Quote: "The Business Entity Division operates as a depository for records of domestic entities and foreign entities that have qualified to transact business in Alabama. The types of entities we serve include For-Profit Corporations, Non-Profit Corporations, Limited Liability Companies, ..."
- Source: al-sos-business-entities, https://www.sos.alabama.gov/business-entities (read 2026-12-04)

**Online filing is through the Secretary of State's Alabama.gov online services; domestic formation starts at the filing page that lists the fees.**
- Quote (online services menu): "Business Entity Services ... Domestic Formation ... Foreign Registration ... Name Reservation Menu ... Certificate of Existence"
- Quote (footer): "This online service is provided by Alabama Interactive, LLC, a third party, working under a contract awarded and administered by Alabama's Department of Finance ... The online price of items or services purchased through Alabama.gov, the state's official web portal, includes funds to develop, maintain, enhance and expand offerings of the state's portal."
- Sources: al-sos-online-services, https://www.alabamainteractive.org/sos/welcome.action; al-sos-online-fees, https://www.alabamainteractive.org/sos/introduction_input.action (read 2026-12-04). The SOS site links the first as "Online Services" (al-sos-business-entities).

**Business search URL.**
- Quote: "Business Entity Search Options ... Entity Name" linking to `https://arc-sos.state.al.us/CGI/CORPNAME.MBR/INPUT`
- Source: al-sos-entity-records, https://www.sos.alabama.gov/government-records/business-entity-records (read 2026-12-04). **The search host itself timed out from our client; see the table above.**

## Statute

**The LLC law is Code of Alabama 1975, Title 10A, Chapter 5A; formation is under Section 10A-5A-2.01.**
- Quote: "PURPOSE: In order to form a Limited Liability Company (LLC) under Section 10A-5A-2.01 of the Code of Alabama 1975, this Certificate of Formation and the appropriate filing fees must be filed with the Office of the Secretary of State. The information required in this form is required by Title 10A."
- Quote: "Series LLC complying with Title 10A, Chapter 5A, Article 11"; "Professional LLC complying with Title 10A, Chapter 5A, Article 8"
- Source: al-sos-formation-form, https://www.sos.alabama.gov/sites/default/files/2026-03/DomesticLLCFormation.pdf (read 2026-12-04)
- `statute.url` points to `https://alaleg.gov/code-of-alabama?section=10A-5A-2.01`, the Legislature's official Code page for that section. **It is JavaScript-only and we couldn't read it**, so it isn't listed in `sources`. The citation's `src` is the SOS form.

## Formation

**Document: Certificate of Formation.**
- Quote: "STATE OF ALABAMA DOMESTIC LIMITED LIABILITY COMPANY (LLC) CERTIFICATE OF FORMATION"
- Quote: "Domestic Limited Liability Company Certificate of Formation and Foreign Limited Liability Company Application for Registration forms are available."
- Sources: al-sos-formation-form; al-sos-llcs, https://www.sos.alabama.gov/business-entities/llcs (read 2026-12-04)

**State fee is $200.**
- Quote: "Domestic LLC Filing Filing Fees Secretary of State: $200.00"
- Source: al-sos-llcs (read 2026-12-04)
- Quote: "DOMESTIC LIMITED LIABILITY COMPANIES Certificate of Formation $200.00 Ala. Code § 10A-1-4.31"
- Source: al-sos-fee-schedule, https://www.sos.alabama.gov/sites/default/files/form-files/FeeSchedule.pdf (read 2026-12-04; schedule "revised ... August 23, 2023")
- Quote: "What is the fee required by the Secretary of State when filing a business formation? The required fee is $200."
- Source: al-sos-brochure, https://www.sos.alabama.gov/sites/default/files/Business-Entities/Domestic%20Business%20Entities%20Brochure%202022.pdf (read 2026-12-04)

**Online: $208 in total ($100 SOS fee + $100 county fee + $8 portal charge), by card.**
- Quote: "Domestic Filing $100.00 County Fee $100.00 Secretary of State Fee Total Fee through Alabama.gov: $208.00"
- Quote: "Non-Subscriber payments will be processed via credit card (Visa, MasterCard, Discover, or American Express)."
- Source: al-sos-online-fees, https://www.alabamainteractive.org/sos/introduction_input.action (read 2026-12-04; we checked the raw HTML to confirm the amounts sit under "Domestic Filing")
- Supporting quote on what online prices include: "**All online fees are a combination of the statutory fee for the most expeditious service available and a portal fee for the vendor."
- Source: al-sos-be-fees-2021, https://www.sos.alabama.gov/sites/default/files/2022-01/2021FeeSchedule.pdf (read 2026-12-04)

**By mail: $200 by check, money order or credit card; a card payment on the paper form adds 3% of the total plus $2.**
- Quote: "INSTRUCTIONS: Mail 2 copies of this completed form along with a self-addressed, stamped envelope to: *Secretary of State, Business Services, P.O. Box 5616, Montgomery, Alabama 36103. *Include a check, money order, or credit card payment for the $200.00 processing fee."
- Quote: "The document of record will be stamped showing the receipt of the filing fee but will not show convenience fees (these fees are 3% of the total charge plus $2.00)."
- Source: al-sos-formation-form (read 2026-12-04)

**$100 of the $200 goes to the county where the registered agent's office is.**
- Quote: "*The Secretary of State shall pay the sum of $100.00 to the county treasurer for the county in which the office of the initial registered agent for that entity is located."
- Source: al-sos-formation-form (read 2026-12-04)

**Methods: online and mail.**
- Quote: "You can also submit the documents and pay the fee through our online services at www.sos.alabama.gov (select “Business Services” and then “Domestic Formation.”)" and "Mail the formation document, name reservation certificate, and $200 filing fee to our office: P.O. Box 5616, Montgomery, AL 36103."
- Source: al-sos-brochure (read 2026-12-04)

**Online processing: completed in the session; you print the filed documents yourself, available to download for 15 days.**
- Quote: "*You may file the Certificate of Formation online in the time it takes to type this request." (al-sos-formation-form)
- Quote: "Complete the online services prompts, input your credit card information, and print out your formation documents from your printer." (al-sos-brochure)
- Quote: "Your document(s) will only be available to download for 15 days. Notices will NOT be mailed. You must use this website to retrieve your document(s)." (al-sos-online-fees)
- Read 2026-12-04. No mail processing time and no expedite option found.

**A name reservation is required before filing, and the certificate is attached.**
- Quote: "You must obtain a Certificate of Name Reservation [10A-1-4.02(f)] prior to filing your formation documents." (al-sos-llcs)
- Quote: "2. *A copy of the Name Reservation Certificate from the Office of the Secretary of State must be attached.*" (al-sos-formation-form)
- Quote: "In order to create a business entity, you will need a Name Reservation and a Certificate of Formation." (al-sos-brochure)
- Read 2026-12-04.

**Delayed effective date up to 90 days after signing.**
- Quote: "The undersigned specify / / as the effective date (must be on or after the date filed in the office of the Secretary of State, but no later than the 90th day after the date this instrument was signed)"
- Source: al-sos-formation-form (read 2026-12-04)

## Name reservation

**Fee $25 (paper); $28 online ($27 with a yearly Alabama.gov subscription).**
- Quote: "*Include a check, money order, or credit card payment for the $25.00 processing fee." (al-sos-name-reservation-form, https://www.sos.alabama.gov/sites/default/files/2022-09/domesticEntityNameReservation.pdf)
- Quote: "Name Reservations (New/Duplicate/Correction/Renewal/Transfer) $25.00" (al-sos-fee-schedule)
- Quote: "Name Reservation Filing or Transfer $25.00 Subtotal Total Fee through Alabama.gov: $28.00 for Non-Subscribers $27.00 with yearly subscription" (al-sos-online-fees)
- Quote: "Name reservations can be made through a paper form ($25) or online ($28)." (al-sos-brochure)
- Read 2026-12-04. See conflict 1 for the form's $27.75.

**Renewal: one year at a time, only in the 90 days before it expires; no renewal once the LLC is formed.**
- Quote: "PURPOSE: To request a one year renewal of an existing Name Reservation in accordance with the Code of Alabama 1975, 10A-1-05.01 et seq. ... This request can only be processed during the 90-day period immediately preceding the expiration of the reservation [10A-1-5.15]."
- Quote: "You cannot renew a name that has completed formation/registration."
- Source: al-sos-name-renewal-form, https://www.sos.alabama.gov/sites/default/files/2022-09/nameReservationRenewal.pdf (read 2026-12-04)
- **Initial term not found** (see above).

**Name must include "Limited Liability Company", "L.L.C." or "LLC".**
- Quote: "Your entity name must contain the words Limited Liability Company or the abbreviation L.L.C. or LLC." (al-sos-llcs, read 2026-12-04)

## Registered agent

**Agent must be located in Alabama; registered office must be an Alabama street address, no PO boxes; one agent only.**
- Quote: "3. The name of the registered agent (only one agent): Street (no PO Boxes) address of registered office (must be located in Alabama)" (al-sos-formation-form)
- Quote: "4. Change the name of the Registered Agent (must be located in Alabama) for this entity to:" and "7. The entity certifies that the street address of the registered office and the street address of the registered agent’s business are the same and located in Alabama." (al-sos-change-agent-form, https://www.sos.alabama.gov/sites/default/files/2022-09/ChangeRegisteredAgent.pdf)
- Read 2026-12-04.

**Agent may be an individual or an entity.**
- Quote: "I, the undersigned, consent to appointment as registered agent for (entity name in blank). Date (MM/DD/YYYY) Typed name of agent (individual or entity)"
- Source: al-sos-change-agent-form (read 2026-12-04)

**Own agent: inference only** (see "Not found or not settled").

**Changing agent or office costs $100; the new agent signs a consent.**
- Quote: "*Include a check, money order, or credit card payment for the $100.00 processing fee." and "The new registered agent must sign the consent to appointment in the consent box prior to filing." (al-sos-change-agent-form)
- Quote: "Change of Registered Agent or Office by Entity $100.00 Ala. Code § 10A-1-4.31" (al-sos-fee-schedule)
- Read 2026-12-04.

**SOS publishes a list of registered agents but doesn't endorse them.**
- Quote: "List of Registered Agents ... This listing is provided in response to a frequently asked question. The Office of the Alabama Secretary of State does not endorse nor recommend these Registered Agents."
- Source: al-sos-business-forms, https://www.sos.alabama.gov/business-entities/business-downloads (read 2026-12-04)

**Agent resignation has no fee.**
- Quote: "Fill out the Notice of Registered Agent Resignation Form ... There is no fee involved with this filing." (al-sos-brochure, read 2026-12-04)

## Recurring: Business Privilege Tax (Alabama Department of Revenue)

**Who files: every LLC organized or registered in Alabama, but only if the tax works out to more than $100. Pass-through LLCs (partnership or disregarded) file Form PPT; LLCs taxed as corporations file Form CPT.**
- Quote: "Every corporation, limited liability entity, and disregarded entity doing business in Alabama or organized, incorporated, qualified, or registered under the laws of Alabama is required to file an Alabama Business Privilege Tax Return. ... Limited liability entities taxed as corporations for federal income tax purposes must also file Alabama Form CPT. S-corporations, limited liability entities and disregarded entities must file Alabama Form PPT."
- Source: al-dor-bpt, https://www.revenue.alabama.gov/individual-corporate/alabama-business-privilege-tax-and-corporate-share-tax/ (read 2026-12-04)
- Quote: "Every corporation, limited liability entity, business trust, disregarded entity, and real estate investment trust (REIT) that is doing business in Alabama or has qualified with the Alabama Secretary of State to do business in Alabama is required to file an Alabama Business Privilege Tax Return if the privilege tax due calculates to more than one hundred dollars ($100)."
- Source: al-dor-ppt-instructions, https://www.revenue.alabama.gov/wp-content/uploads/2026/01/26fpptinstr.pdf (read 2026-12-04)

**Exemption: from taxable years beginning after December 31, 2023 (Act 2022-252), tax of $100 or less is fully exempt and no return is filed.**
- Quote: "For the taxable years beginning after December 31, 2023, there is a full exemption from the business privilege tax on tax due of $100 or less (Act 2022-252, §40-14(A)-22, Code of Ala., 1975). Taxpayers whose business privilege tax is calculated to be $100 or less are not required to file a Business Privilege Tax Return (BPTIN/CPT/PPT)." (al-dor-bpt)
- Quote: "Line 19. Privilege Tax Due – Enter the difference between line 17 and line 18. If $100 or less, STOP. You do not have a filing requirement. Do not submit return." (al-dor-ppt-instructions)
- Quote: "Minimum Privilege Tax: Alabama ACT 2022-252 amends Section 40-14(A)-22. For taxable year 2026, taxpayers who would be subject to the minimum tax of one hundred dollars ($100), do not have a filing requirement." (al-dor-ppt-instructions; same words in al-dor-bpt-quick-ref, https://www.revenue.alabama.gov/wp-content/uploads/2026/01/26quickrefcptpptinst.pdf)
- Quote: "For taxable years beginning on or after January 1, 2024, every corporation, limited liability entity, and disregarded entity doing business in Alabama or organized, incorporated, qualified, or registered under the laws of Alabama who would otherwise be subject to the minimum tax due shall be exempt from the privilege tax." (al-dor-faq-who-files, https://www.revenue.alabama.gov/faqs/what-taxpayers-must-file-an-alabama-business-privilege-tax-return/)
- Quote on the form: "19 Privilege Tax Due (line 17 less line 18) If $100 or less, STOP. You do not have a filing requirement. Do not submit return." (al-dor-ppt-form, https://www.revenue.alabama.gov/wp-content/uploads/2026/01/26fppt.pdf)
- All read 2026-12-04. **We could not read Act 2022-252 or §40-14A-22 themselves** (see the blocked table). What we state rests on ADOR's own pages.

**Minimum tax: $100, and an LLC that would owe only the minimum is exempt; above $100 the full computed tax is due.** Quotes as above. Our wording: the tax "applies only if the tax, figured on the LLC's Alabama net worth, comes to more than $100".

**How the tax is figured (rate table, maximums).**
- Quote: "the Alabama business privilege tax is computed by multiplying the taxpayer’s net worth in Alabama (the Taxable Alabama Net Worth) by the business privilege tax rate applicable to the taxpayer." (al-dor-bpt-quick-ref)
- Rate table quote (al-dor-ppt-instructions, Line 16b): "Federal Taxable Income Apportioned to Alabama ... — $ 1 .00025 $ .25 per $1,000; $ 1 $ 200,000 .00100 $ 1.00 per $1,000; $ 200,000 $ 500,000 .00125 $ 1.25 per $1,000; $ 500,000 $ 2,500,000 .00150 $ 1.50 per $1,000; $ 2,500,000 — .00175 $ 1.75 per $1,000"
- Quote: "S-corporations, LLEs, and disregarded entities have a $15,000 maximum levy for the Alabama Business Privilege Tax." and "LLEs meeting the definition of “electing family limited liability entity” ... have a maximum levy for the Alabama Business Privilege Tax of $500." (al-dor-ppt-instructions)
- Quote on the net worth date: "The determination period is defined in Section 40-14A-1, Code of Alabama 1975, as the taxpayer’s taxable year next preceding the taxpayer’s current taxable year (Generally, it is the taxable year that just ended)." (al-dor-ppt-instructions)
- Read 2026-12-04.

**Single-member LLCs: one owned by an individual figures and pays its own tax; one owned by an entity that is itself subject to the tax is exempt.**
- Quote: "If the taxpayer is a disregarded entity that has as its single member an entity that IS subject to the Alabama Business Privilege Tax, then the taxpayer is exempt from the privilege tax and the associated filing requirements." and "Disregarded entity owners that are not subject to the Alabama business privilege tax include, but are not limited to: resident individual taxpayers; non-resident individual taxpayers; general partnerships; and, foreign business entities not doing business in the state of Alabama and not registered with the Alabama Secretary of State’s Office to do business in the state of Alabama."
- Source: al-dor-ppt-instructions (read 2026-12-04)

**Due date: same date as the LLC's federal income tax return; next business day if that's a weekend or state holiday. Filing extension follows the federal one, but payment isn't extended.**
- Quote: "Original Due Date. Form PPT and CPT are due on the same date as the corresponding federal income returns are required to be filed as provided under federal law. If the due date falls on a Saturday, Sunday, or state holiday, the return will be due the following business day."
- Quote: "Automatic Extension. An automatic extension to file its Alabama income tax return consistent with the extension allowed for the taxpayer’s corresponding federal income tax return is allowed. An extension of time granted to file is not an extension of time for payment of the tax."
- Source: al-dor-bpt (read 2026-12-04)
- Quote: "There is no provision in the Alabama business privilege tax law to allow an extension of time to pay the amount of tax due." (al-dor-ppt-instructions)
- We don't give the calendar date (March 15 or April 15), because that depends on the LLC's federal tax classification and would need an IRS citation.

**First-year (initial) return: Form BPT-IN within two and a half months after formation, only if the tax comes to more than $100; no extension; rate fixed at .00025, prorated for the days left in the tax year.**
- Quote: "Section 40-14A-29, Code of Alabama 1975, requires newly organized corporations, limited liability entities, and disregarded entities to file an initial Business Privilege Tax Return and to pay the business privilege tax due if it calculates to more than one hundred dollars ($100), within two and one-half months after the date of qualification."
- Quote: "Line 17. Tax Rate – The number on line 17 should be .00025." and "Line 19. Ratio of Days Remaining in the Tax Year Divided by 365 – Enter the ratio of the number of days remaining in the calendar year or, if different, the number of days remaining in the taxpayer’s taxable year, divided by 365."
- Quote: "Line 20. Privilege Tax Due. Multiply line 18 (Gross Tax Due) by line 19 (Ratio of Days Remaining in Taxable Year). If $100 or less, STOP. You do not have a filing requirement. Do not submit return."
- Source: al-dor-bptin-instructions, https://www.revenue.alabama.gov/wp-content/uploads/2026/01/26bptininstr.pdf (read 2026-12-04)
- Quote: "There is no extension of time to file the form BPT-IN. The form BPT-IN must be filed within two- and one-half months after the entity incorporates, organizes, qualifies, or starts doing business in the State." (al-dor-bpt)
- Quote on the form: "NOTE: Initial returns must be filed within 2-1/2 months of incorporation, organization or qualification." and "DO NOT FILE FORM BPT-IN AS AN ANNUAL RETURN" (al-dor-bptin-form, https://www.revenue.alabama.gov/wp-content/uploads/2026/01/26fbptin.pdf)
- Read 2026-12-04.

**Late penalties: late filing 10% of the tax or $50, whichever is greater; late payment 1% a month up to 25%; plus interest.**
- Quote: "The penalty for failure to timely file an Alabama business privilege tax return by the due date is 10% of the tax shown due with the return or $50, whichever is greater. The penalty for failure to timely pay the amount of tax shown due on an Alabama business privilege tax return equals to 1% of the amount of tax shown due on the return for each month the tax is unpaid – not to exceed 25% of the amount shown due on the return."
- Source: al-dor-ppt-instructions, Line 8 (read 2026-12-04). Same rule in al-dor-bptin-instructions, Line 15.

**The tax stays due every registered year, active or not, until the LLC is dissolved or withdrawn with the SOS.**
- Quote: "The Business Privilege Tax remains due every registered year until the entity is legally dissolved/withdrawn through Alabama Secretary of State, regardless of whether such entity is actively doing business in Alabama." (al-dor-bpt; same in al-dor-faq-who-files)
- Quote: "Any entity that shows a status of “exists” on the Secretary of State’s website is subject to being taxed." (al-sos-brochure)
- Read 2026-12-04.

**Delinquency notices.**
- Quote: "If you have received a business privilege tax delinquency notice from the Alabama Department of Revenue, and you have not filed the required return or made the required payment please do so at this time in order to avoid any further interest and penalties."
- Source: al-dor-faq-who-files, related FAQs section (read 2026-12-04)

**Certificate of Compliance ($13.30) and the affidavit for skipped returns.**
- Quote: "Cost: $13.30 per request ($10 fee + $3.30 service charge)"; "A Certificate of Compliance will be issued after ALDOR confirms the entity has: Filed all required tax returns; and Paid all tax shown as due and payable on those returns."; "If an entity did not file a BPT return for any taxable year beginning after December 31, 2023, ALDOR may require the submission of Form BPT-Exempt Affidavit of Minimum Tax Exemption before issuing a Certificate of Compliance."; link text "Form BPT-NFR Affidavit of Minimum Tax Exemption"
- Source: al-dor-faq-compliance, https://www.revenue.alabama.gov/faqs/how-do-i-obtain-a-certificate-of-compliance-from-alabama-department-of-revenue/ (read 2026-12-04)
- Quote (withdrawing a foreign entity): "Withdrawals Complete a Request for Certificate of Compliance. ... Certificate of Compliance cannot be more than six months old to be accepted by SOS" (al-dor-bpt)

**How to file: My Alabama Taxes online; login letter usually 4 to 6 weeks after SOS registration; paper check or money order only under $750, with Form BPT-V.**
- Quote: "File and Pay Business Privilege Tax Online" linking to `https://myalabamataxes.alabama.gov/` (al-dor-bpt)
- Quote: "Taxpayers must receive an (Online Filing Info) letter to sign up for MAT. Normally after they have registered their business with the Secretary of State, taxpayers will receive their letter within 4-6 weeks from the Alabama Department of Revenue." (al-dor-faq-who-files)
- Quote: "Pay via Credit/Debit card or ACH online with MyAlabamaTaxes." and "Check or money orders may be mailed if the amount owed is less than $750. Attach voucher Form BPT-V and payment." (al-dor-faq-who-files)
- Read 2026-12-04.

## Annual report with the Secretary of State

**Alabama LLCs don't file a separate annual report with the SOS.** (Evidence by listing; see "Not found or not settled".)
- Quote: "Corporations authorized to transact business in Alabama are no longer required by law to file an annual report with the Secretary of State." (al-sos-business-entities; same notice on al-sos-online-services)
- Fee schedule, corporations: "Domestic For-Profit Annual Report (collected by ADOR for SOS) $10.00 Ala. Code § 10A-2-16.22"
- Fee schedule, LLCs (complete list): "DOMESTIC LIMITED LIABILITY COMPANIES Certificate of Formation $200.00 ... Amended and Restated Certificate of Formation $100.00 ... Amendment to Formation/Organization $100.00 ... Any other document required or permitted under Title 10A $100.00 ... Articles of Dissolution $100.00" (no annual report)
- Source: al-sos-fee-schedule (read 2026-12-04)

## Privacy, publication, operating agreement

**Members and managers aren't named in the Certificate of Formation; the organizer certifies at least one member.**
- Quote: "4. The undersigned certify that there is at least one member of the limited liability company." Items 1 to 6 cover name, name reservation, registered agent and office, member certification, LLC type (series, professional, nonprofit) and effective date. Signed: "Typed title (organizer or attorney-in-fact)". Also "This form was prepared by: (type name and full address)".
- Source: al-sos-formation-form (read 2026-12-04)

**No publication requirement.**
- Quote: "In order to create a business entity, you will need a Name Reservation and a Certificate of Formation." (al-sos-brochure)
- Quote: "The filing of the limited liability company is effective immediately on the date received by the office of the Secretary of State, Business Services Division or at the delayed filing date" (al-sos-formation-form)
- Read 2026-12-04. Not checked against the statute (blocked).

**Operating agreement: unconfirmed against the statute.** Only the brochure quote above (two documents needed to create the entity). No operating agreement is filed with the SOS.

## Foreign LLC registration

**Application for Registration, $150 (paper); $156 online; name reservation required first; agent must be physically in Alabama.**
- Quote: "Foreign LLC Filing Filing Fees Secretary of State: $150.00" and "You must obtain a Certificate of Name Reservation [10A-1-5.11] prior to filing the Application for Registration." (al-sos-llcs)
- Quote: "FOREIGN LIMITED LIABILITY COMPANIES Application for Registration $150.00 ... Late Filing Penalty $150.00 per year ... Online Application for Registration $150.00" (al-sos-fee-schedule)
- Quote: "Foreign Filing $150.00 Subtotal Total Fee through Alabama.gov: $156.00" (al-sos-online-fees)
- Quote: "9. Name of registered agent for service of process (MUST be physically located in Alabama)" (al-sos-foreign-llc-form, https://www.sos.alabama.gov/sites/default/files/2022-09/ForeignLLCRegistration.pdf)
- Read 2026-12-04.

## Other fees

| Item | Amount | Quote | Source |
|---|---|---|---|
| Amendment to Certificate of Formation | $100 | "Amendment to Formation/Organization $100.00"; form: "$100.00 processing fee" | al-sos-fee-schedule; al-sos-amendment-form (https://www.sos.alabama.gov/sites/default/files/2022-09/DomesticLLCAmendment.pdf) |
| Amended and Restated Certificate of Formation | $100 | "Amended and Restated Certificate of Formation $100.00" | al-sos-fee-schedule |
| Change of registered agent or office | $100 | see Registered agent | al-sos-fee-schedule; al-sos-change-agent-form |
| Certificate of existence, mail | $25 | "Standard Processing: The fee is $25.00 for all entity types. All applications will be processed within 24 - 48 hours of receipt." | al-sos-coe-form (https://www.sos.alabama.gov/sites/default/files/2024-11/CertificateofExistence.pdf); al-sos-fee-schedule |
| Certificate of existence, online | $28 | "The online service must be paid by credit card and is $28.00 with immediate processing" | al-sos-coe-form; al-sos-be-fees-2021 |
| Name reservation, online | $28 | see Name reservation | al-sos-online-fees |
| Name reservation renewal | $25 | "$25.00 processing fee"; "one year renewal" | al-sos-name-renewal-form; al-sos-fee-schedule |
| Certificate of Reinstatement | $100 | "*Include a check, money order, or credit card payment for the $100.00 processing fee." "A copy of the certified true and complete copy of the limited liability company certificate of formation must be attached." | al-sos-reinstatement-form (https://www.sos.alabama.gov/sites/default/files/2022-09/DomesticLLCReinstatement.pdf) |
| Articles of Dissolution | $100 | "Articles of Dissolution $100.00"; form: "$100.00 processing fee" | al-sos-fee-schedule; al-sos-dissolution-form (https://www.sos.alabama.gov/sites/default/files/2022-09/DomesticLLCDissolution.pdf) |
| Copies of documents | $2/page | "Copies of Documents $2.00/page"; 2021 sheet: "Online – (print immediately) $3.50 per page" | al-sos-fee-schedule; al-sos-be-fees-2021 |
| Certification of documents | $10 | "Certification of Documents $10.00" | al-sos-fee-schedule |
| Returned check | $30 | "Bad Check Fees $30.00" | al-sos-fee-schedule |
| Certificate of Compliance (Department of Revenue) | $13.30 | "Cost: $13.30 per request ($10 fee + $3.30 service charge)" | al-dor-faq-compliance |

The Certificate of Existence form also says: "This is not a Certificate of Compliance (Good Standing) request. That document is issued by the Alabama Department of Revenue" (al-sos-coe-form).

## Changes

**2024-01-01: Act 2022-252 exemption takes effect** (taxable years beginning after December 31, 2023). Quotes under "Exemption" above (al-dor-bpt, al-dor-faq-who-files).

## Lead's re-check (December 4, 2026)

These figures were re-read from the official files themselves, downloaded on Dec 4, 2026, and they match the quotes above:
- SOS fee schedule (revised Aug 23, 2023), "LIMITED LIABILITY COMPANIES" section: "Certificate of Formation $200.00". Under "FOREIGN LIMITED LIABILITY COMPANIES": "Application for Registration $150.00" and "Late Filing Penalty $150.00 per year". "Name Reservations (New/Duplicate/Correction/Renewal/Transfer) $25.00". The schedule lists no annual report for LLCs; it lists one only for domestic for-profit corporations ("collected by ADOR for SOS").
- Formation form: "under Section 10A-5A-2.01 of the Code of Alabama 1975"; "$200.00 processing fee"; "$100.00 to the county treasurer"; "A copy of the Name Reservation Certificate ... must be attached"; "Street (no PO Boxes) address of registered office (must be located in Alabama)".
- SOS LLCs page: "You must obtain a Certificate of Name Reservation [10A-1-4.02(f)] prior to filing your formation documents."
- Alabama.gov portal: "Total Fee through Alabama.gov: $208.00" (domestic), "$156.00" (foreign), "$28.00 for Non-Subscribers" (name reservation).
- ADOR BPT page: "full exemption from the business privilege tax on tax due of $100 or less (Act 2022-252 ...)" and "not required to file a Business Privilege Tax Return (BPTIN/CPT/PPT)".
- PPT instructions: "If $100 or less, STOP. You do not have a filing requirement."; late filing "10% of the tax shown due with the return or $50, whichever is greater".
- BPT-IN instructions: "within two and one-half months after the date of qualification"; "Line 17 ... should be .00025".

How the site shows the required name reservation:
- `nameReservation.required: true`, which is new in the schema.
- The fee to form is $225: $200 cheapest filing plus the $25 reservation. Rankings, tables and the calculator all use that figure.
- The state page explains the split.

**Still to check before publishing** (needs a real browser):
- **Owner as agent:** read Code of Alabama §10A-1-5.31 on alaleg.gov to confirm an individual member can serve as registered agent and on what residence condition. The site is JavaScript-only. Its data feed refused automated requests (403), and we don't work around that. The forms support "individual or entity" with an Alabama street address; the page currently says "Yes, if you're located in Alabama and have an Alabama street address for the registered office".
- **Business search link:** check that `https://arc-sos.state.al.us/CGI/CORPNAME.MBR/INPUT` loads. It timed out from here, and the SOS lists this link.

## Settled on December 5, 2026 (owner's browser)

- **Code of Alabama §10A-1-5.31**, read on alaleg.gov. Its history includes Act 2026-495. The section says:
  - "(b) A registered agent: ... (2) may be: (A) an individual who is a resident of this state; or (B) a domestic entity or a foreign entity that is registered to transact business in this state; (3) must maintain a business office at the same address as the entity's registered office; and (4) may not perform its duties or functions solely through the use of a virtual office, the retention by the agent of a mail forwarding service, or both."
  - "(c) The registered office: (1) must be located at a street address in this state where process may be personally served on the entity's registered agent; (2) is not required to be a place of business of the filing entity ...; and (3) may not be solely a mailbox service or a telephone answering service."
  - So an owner can be the LLC's agent only if they **live in Alabama**, which is stricter than the forms' "located in Alabama". The data now says so and cites the statute (`al-code-agent`).
- **Business search link:**
  - The SOS's Business Entity Records page links "Entity Name" search to `https://arc-sos.state.al.us/CGI/CORPNAME.MBR/INPUT`.
  - That host didn't load from outside the US, in a real browser or in our tools; it probably serves US visitors only.
  - We link to the SOS Business Entity Records page instead, which loads and links to every search.
