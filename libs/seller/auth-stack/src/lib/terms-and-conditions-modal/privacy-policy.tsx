import { colors, fontConfig } from '@zonofi/shared';
import React from 'react';
import { ScrollView, Text, View } from 'react-native';
import { DisplayText } from './display-text';

/* eslint-disable-next-line */
export interface PrivacyPolicyProps {}

export const PrivacyPolicy: React.FC<PrivacyPolicyProps> = () => {
  return (
    <ScrollView>
      <Text
        style={{
          marginVertical: 16,
          color: colors.eerieBlack.teritiary,
          ...fontConfig.default.segoeBold,
        }}
      >
        Last updated on 24 May 2023
      </Text>
      <DisplayText
        text={`Pharmarack Technologies Private Limited, a private limited company incorporated under the provisions of Companies Act 2013 bearing CIN: U72900PN2015PTC156535 having its registered office at Off No 201, 202, 203, 2nd Floor, Pride Portal Shivaji House, Senapati Bapat Road, Bhamburda, Pune - 411016 (“Pharmarack", "us", "we", or "our") operates the http://www.pharmaconnect.com website (the "Service"). This privacy policy governs your use of the software application Pharmaconnect ("Application") for mobile devices that was created by Pharmarack. `}
      />
      <DisplayText
        text={`This page informs you of our policies regarding the collection, use and disclosure of Personal Information when you use our Service. Registration with us is mandatory in order to be able to use the basic features of the Application. We will not use or share your information with anyone except as described in this Privacy Policy.`}
      />
      <DisplayText
        text={`We use your Personal Information for providing and improving the Service. By using the Service, you agree to the collection and use of information in accordance with this policy. Unless otherwise defined in this Privacy Policy, terms used in this Privacy Policy have the same meanings as in our Terms and Conditions, accessible at http://www.pharmarack.com.`}
      />
      <DisplayText text={`Information Collection and Use `} heading={true} />
      <DisplayText
        text={`While using our Service, we may ask you to provide us with certain personally identifiable information that can be used to contact or identify you. The type of Information we collect and how we Process it will vary depending on the relationship we have with you. We usually collect personal data because you have provided it to us. Personally identifiable information may include, but is not limited to, your name, phone number, postal address and other information ("Personal Information"). When you register with us and use the Application, you generally provide (a) your name, email address, age, user name, password and other registration information; (b) transaction-related information, such as when you make purchases, respond to any offers, or download or use applications from us; (c)financial/other information you provide us when you contact us for help; (d) credit card, debit card, UPI ID and Bank information for purchase and use of the Application, and; (e) information you enter into our system when using the Application, such as contact information and project management information. `}
      />
      <DisplayText
        text={
          'To verify the business on the application, the images of Drug License Copy, profile photo, GST, PAN, etc. may be required <Text style={{fontSize:10}}> subject to change as company may fit deems necessary in line with existing law </Text>'
        }
      />
      <DisplayText text={`Purpose/ Usage `} heading={true} />
      <DisplayText
        text={`We will only process your personal data in connection with our ordinary business activities, including the fulfilment of our legal or regulatory obligations. We will do so on the basis of your consent, performance of a contract, compliance with a legal obligation or legitimate interest. The purposes for which we may process your personal data include: `}
      />
      <View style={{ marginLeft: 16 }}>
        <DisplayText text={`a.    Providing our services; `} />
        <DisplayText
          text={`b.     Complying with our legal and regulatory obligations; `}
        />
        <DisplayText
          text={`c.     Managing our business development and marketing activities `}
        />
        <DisplayText
          text={`d.     Handling your job application or otherwise managing our recruitment processes; `}
        />
        <DisplayText
          text={`e.     Generating statistics regarding the use of our website or to analyse and improve on our website; and `}
        />
        <DisplayText
          text={`f.     Fulfilling our legal, regulatory and risk management obligations, including establishing, exercising or defending legal claims. `}
        />
      </View>
      <DisplayText text={`Log Data `} heading={true} />
      <DisplayText
        text={`In addition, the Application may collect certain information automatically, including, but not limited to, the type of mobile device you use, your mobile devices unique device ID, the IP address of your mobile device, your mobile operating system, the type of mobile Internet browsers you use, and information about the way you use the Application. This Application does not collect precise information about the location of your mobile device. `}
      />
      <DisplayText text={`Cookies`} heading={true} />
      <DisplayText
        text={`Cookies are files with small amount of data, which may include an anonymous unique identifier. Cookies are sent to your browser from a web site and stored on your computer's hard drive. We use "cookies" to collect information. You can instruct your browser to refuse all cookies or to indicate when a cookie is being sent. However, if you do not accept cookies, you may not be able to use some portions of our Service. `}
      />
      <DisplayText text={`Service Providers `} heading={true} />
      <DisplayText
        text={`We may employ third party companies and individuals to facilitate our Service, to provide the Service on our behalf, to perform Service-related services or to assist us in analyzing how our Service is used. These third parties have access to your Personal Information only to perform these tasks on our behalf and are obligated not to disclose or use it for any other purpose. `}
      />
      <DisplayText
        text={`Only aggregated, anonymized data is periodically transmitted to external services to help us improve the Application and our service. We will share your information with third parties only in the ways that are described in this privacy statement. `}
      />
      <DisplayText
        text={`We may disclose User Provided and Automatically Collected Information: `}
      />
      <View style={{ marginLeft: 16 }}>
        <DisplayText
          bulleted={true}
          text={`To be in compliance with legal and regulatory obligations, to enforce our rights, to safeguard any third-party rights and in connection with any business transactions, we may share the Information with third-parties for further processing or in connection with our business or as required by law, such as to comply with a subpoena, or similar legal process; `}
        />
        <DisplayText
          bulleted={true}
          text={`when we believe in good faith that disclosure is necessary to protect our rights, protect your safety or the safety of others, investigate fraud, or respond to a government request.`}
        />
        <DisplayText
          bulleted={true}
          text={`with our trusted services providers who work on our behalf, do not have an independent use of the information we disclose to them, and have agreed to adhere to the rules set forth in this privacy statement. `}
        />
        <DisplayText
          bulleted={true}
          text={`if Pharmarack is involved in a merger, acquisition, or sale of all or a portion of its assets, you will be notified via email and/or a prominent notice on our Web site of any change in ownership or uses of this information, as well as any choices you may have regarding this information`}
        />
      </View>
      <DisplayText
        text={`Data Retention Policy, Managing Your Information `}
        heading={true}
      />
      <DisplayText
        text={`We will retain User Provided data for as long as you use the Application and for a reasonable time thereafter. We will retain Automatically Collected information for up to 24 months and thereafter may store it in aggregate. If you’d like us to delete User Provided Data that you have provided via the Application, please contact us at pconnect@pharmarack.com and we will respond in a reasonable time. Please note that some or all of the User Provided Data may be required in order for the Application to function properly, In the case you withdraw consent, Pharmarack shall have the option not to provide services for which the said information was sought. You further authorize us to share the secondary sales and stock data with the respective company and on such company making a written request for the said data. The data so disclosed will be at a consolidated level, and shall not personally identify any of your customer.`}
      />
      <DisplayText text={`Links To Other Sites `} heading={true} />
      <DisplayText
        text={`Our Service may contain links to other sites that are not operated by us. If you click on a third party link, you will be directed to that third party's site. We strongly advise you to review the Privacy Policy of every site you visit. We have no control over, and assume no responsibility for the content, privacy policies or practices of any third party sites or services. `}
      />
      <DisplayText text={`Security`} heading={true} />
      <DisplayText
        text={`We are concerned about safeguarding the confidentiality of your information. We provide physical, electronic, and procedural safeguards to protect information we process and maintain. For example, we limit access to this information to authorized employees and contractors who need to know that information in order to operate, develop or improve our Application. We deploy commercially reasonable security measures to commensurate to industry standards to prevent any person from accessing information without authorization. While we strive to protect your personal data against potential risks and exposures and use systems that are designed to be physically secure and protected from unauthorized access, the absolute security of data in the online sphere cannot be guaranteed. `}
      />
      <DisplayText text={`Changes to This Privacy Policy `} heading={true} />
      <DisplayText
        text={`We may update our Privacy Policy from time to time. We will notify you of any changes by posting the new Privacy Policy on this page and informing you via email or text message. You are advised to review this Privacy Policy periodically for any changes, as continued use is deemed approval of all changes. Changes to this Privacy Policy are effective when they are posted on this page. `}
      />
      <DisplayText text={`Your Consent `} heading={true} />
      <DisplayText
        text={`By using the Application, you are hereby expressly agree and grant consent to the collection, use, processing, and storage of the Information that you provide as set forth in this Privacy Policy now and as amended by us. We reserve the right to share, disclose and transfer the aforesaid Information collected hereunder with our affiliates or any other third parties for such purposes which are notified to you through this Privacy Policy.  `}
      />
      <DisplayText
        text={`"Processing," means using cookies on a computer/handheld device or using or touching information in any way, including, but not limited to, collecting, storing, deleting, using, combining and disclosing information, all of which activities will take place in India. We shall not disclose the user’s data with any third parties, except to the extent provided under this privacy policy, without your prior consent.`}
      />
      <DisplayText text={`Contact Us `} heading={true} />
      <DisplayText
        text={`If you have any questions regarding privacy while using the Application, or have questions about our practices, please contact us via email at pconnect@pharmarack.com. `}
      />
      <DisplayText text={`Governing Law and Jurisdiction `} heading={true} />
      <DisplayText
        text={`This Privacy Policy is governed by and operated in accordance with the laws of India. If any of the parties wish to seek legal recourse, they may do at the courts of law in Mumbai, India. `}
      />
    </ScrollView>
  );
};

export default PrivacyPolicy;
