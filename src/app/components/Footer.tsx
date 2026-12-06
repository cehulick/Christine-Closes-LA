import { EMAIL } from "../site";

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
        <span className="text-center md:text-left">
          Christine Edwards · Berkshire Hathaway HomeServices California
          Properties · DRE #01973089
        </span>
        <a
          href={`mailto:${EMAIL}`}
          className="hover:text-[#1e2a33] transition-colors"
        >
          {EMAIL}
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
          <span className="block font-medium">FRAUD DISCLOSURE</span>
          Communicating through email is not secure or confidential;
          therefore, Berkshire Hathaway HomeServices California Properties
          will never send instructions to you regarding wire transferring of
          funds or requests for confidential financial information such as
          credit card numbers or bank account or routing numbers by email. If
          you receive an email concerning any transaction involving Berkshire
          Hathaway HomeServices California Properties that requests financial
          or confidential information, do not respond to the email and
          immediately contact{" "}
          <a href="mailto:fraud@bhhscal.com" className="underline">
            fraud@bhhscal.com
          </a>
          .
        </p>
        <p>
          <span className="block font-medium">NOTICE OF CONFIDENTIALITY</span>
          This email, and any attachments, are private and confidential; and
          is the property of the sender. It is for the sole use of the
          intended recipient identified above. It may contain information
          that is confidential and prohibited from disclosure. If you are not
          the intended recipient, be advised that you are legally prohibited
          from retaining, using, copying, distributing, or otherwise
          disclosing this information in any manner; and taking any action in
          reliance on the contents of this email is strictly prohibited. If
          you are not the intended recipient, please contact the sender by
          reply email and delete all copies of this message and any
          attachments.
        </p>
      </div>
    </footer>
  );
}
