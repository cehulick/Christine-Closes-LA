export default function Footer({
  borderColor = "#dbe1e6",
}: {
  borderColor?: string;
}) {
  return (
    <footer className="border-t py-8 px-5" style={{ borderColor }}>
      <div
        id="contact"
        className="max-w-6xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4 text-xs text-[#5a6b78]"
      >
        <span>Christine Edwards · The Agency · DRE #01973089</span>
        <a
          href="mailto:christine.edwards@theagencyre.com"
          className="hover:text-[#1e2a33] transition-colors"
        >
          christine.edwards@theagencyre.com
        </a>
        <span>Equal Housing Opportunity</span>
      </div>
      <div
        className="max-w-6xl mx-auto mt-6 pt-6 border-t space-y-3 text-[10px] leading-relaxed text-[#9aa4ab]"
        style={{ borderColor }}
      >
        <p>
          Agent makes no representations, warranties, or guaranties as to the
          accuracy of the information contained herein, including square
          footage, lot size or other information concerning the condition,
          suitability or features of the property. All material is intended
          for informational purposes only and has been obtained from public
          records, MLS, or other sources believed to be reliable, but not
          verified. You should conduct a careful, independent investigation
          of the information and property, and consult with appropriate
          professionals, such as appraisers, architects, civil engineers,
          etc. The material may be subject to errors, omissions, or changes
          regarding price, condition, description of property, accuracy of
          prior sale, or withdrawal without notice. If your property is
          listed with a real estate broker, please disregard. Agent does not
          intend to solicit the offerings of other real estate brokers.
          Agent is happy to work with them and cooperate fully. Agent fully
          supports the principles of the Equal Opportunity Act.
        </p>
        <p>
          ©2026 UMRO Realty Corp., dba The Agency. Registered service marks;
          all rights reserved. The Agency fully supports the Equal Housing
          Opportunity laws. The Agency, its affiliates, subsidiaries, and
          franchisees have not reviewed, approved, nor verified the
          information contained herein. All information and representations
          are solely those of the Agent and not of The Agency. Agent is an
          independent contractor, not an employee of The Agency, and they
          act solely on their own behalf. CalDRE #01904054.
        </p>
      </div>
    </footer>
  );
}
