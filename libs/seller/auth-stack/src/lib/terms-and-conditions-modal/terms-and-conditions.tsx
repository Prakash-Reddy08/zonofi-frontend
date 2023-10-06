import { colors, fontConfig } from '@zonofi/shared';
import React from 'react';
import { ScrollView, Text } from 'react-native';
import { DisplayText } from './display-text';

/* eslint-disable-next-line */
export interface TermsAndConditionsProps {}

export const TermsAndConditions: React.FC<TermsAndConditionsProps> = () => {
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
        text={`Please read these Terms and Conditions ("Terms", "Terms and Conditions") carefully before using the http://www.pharmaconnect.com website (the "Service") operated by Pharmarack ("us", "we", or "our"). By installing the Application (as defined below), you agree to be bound by these terms and conditions ("appterms/webterms"). Please review them carefully before installation and/or acceptance.`}
      />
      <DisplayText
        text={`Your access to and use of the Service is conditioned on your acceptance of and compliance with these Terms. These Terms apply to all visitors, users/customers and others who access or use the Service. By accessing or using the Service you agree to be bound by these Terms. If you disagree with any part of the terms then you may not access the Service.`}
      />
      <DisplayText
        text={`The "Application" shall mean the software provided by Pharmarack to offer services related to Pharmarack, Pharmarack's services and its partners' services, to be used on Apple iOS and Android OS devices and web and any upgrades from time to time and any other software or documentation which enables the use of the Application. Any personal information you supply to Pharmarack when using the Application will be used by Pharmarack in accordance with its Privacy Policy.`}
      />
      <DisplayText text={`Accounts`} heading={true} />
      <DisplayText
        text={`The Application allows you to access certain functionality available on the Pharmaconnect.com website/application. Such access will be governed by the Pharmarack Website’s/ application Terms and conditions. When you create an account with us, you must provide us information that is accurate, complete, and current at all times. Failure to do so constitutes a breach of the Terms, which may result in immediate termination of your account on our Service.`}
      />
      <DisplayText
        text={`You are responsible for safeguarding the password that you use to access the Service and for any activities or actions under your password, whether your password is with our Service or a third-party service. You agree not to disclose your password to any third party. You must notify us immediately upon becoming aware of any breach of security or unauthorized use of your account.`}
      />
      <DisplayText text={`Proprietary Rights and License`} heading={true} />
      <DisplayText
        text={`All trademarks, copyright, database rights and other intellectual property rights of any nature in the Application together with the underlying software code are owned either directly by Pharmarack or by Pharmarack's licensors. Pharmarack hereby grants you a worldwide, non-exclusive, royalty-free revocable license to use the Application for your business and personal use in accordance with these appterms.`}
      />
      <DisplayText text={`Conditions of Use`} heading={true} />
      <DisplayText
        bulleted={true}
        text={`You will not, nor allow third parties on your behalf to (i) make and distribute copies of the Application (ii) attempt to copy, reproduce, alter, modify, reverse engineer, disassemble, decompile, transfer, exchange or translate the Application; or (iii) create derivative works of the Application of any kind whatsoever.`}
      />
      <DisplayText
        bulleted={true}
        text={`The Application is currently made available to you free of charge for your,  official use. Pharmarack reserves the right to amend or withdraw the Application, or charge for the application or service provided to you in accordance with these appterms, at any time and for any reason.`}
      />
      <DisplayText
        bulleted={true}
        text={`You acknowledge that the terms of agreement with your respective mobile network provider ('Mobile Provider') will continue to apply when using the Application. As a result, you may be charged by the Mobile Provider for access to network connection services for the duration of the connection while accessing the Application or any such third party charges as may arise. You accept responsibility for any such charges that arise.`}
      />
      <DisplayText
        bulleted={true}
        text={`If you are not the bill payer for the mobile telephone or handheld device being used to access the Application, you will be assumed to have received permission from the bill payer for using the Application.`}
      />
      <DisplayText text={`Availability`} heading={true} />
      <DisplayText
        bulleted={true}
        text={`This Application is available to handheld mobile devices running Apple iOS and Android OS Operating Systems and web based systems. Pharmarack will use reasonable efforts to make the Application available at all times. However you acknowledge the Application is provided over the internet and mobile networks and so the quality and availability of the Application may be affected by factors outside Pharmarack's reasonable control.`}
      />
      <DisplayText
        bulleted={true}
        text={`Pharmarack, its group of companies and sub-contractors do not accept any responsibility whatsoever for unavailability of the Application, or any difficulty or inability to download or access content or any other communication system failure which may result in the Application being unavailable.`}
      />
      <DisplayText
        bulleted={true}
        text={`Pharmarack will not be responsible for any support or maintenance for the Application.`}
      />
      <DisplayText text={`System Requirements`} heading={true} />
      <DisplayText
        bulleted={true}
        text={`In order to use the Application, you are required to have a compatible mobile telephone or handheld device or systems, internet access, and the necessary minimum specifications ('Software Requirements').`}
      />
      <DisplayText
        bulleted={true}
        text={`The Software Requirements are as follows: Apple iOS devices running iOS 4 or iOS 5, and Android OS devices running Android OS 2.3 onwards; Language: English. `}
      />
      <DisplayText
        bulleted={true}
        text={`The version of the Application software may be upgraded from time to time to add support for new functions and services.`}
      />
      <DisplayText text={`Obligations of Pharmarack`} heading={true} />
      <DisplayText
        bulleted={true}
        text={`In the Pharmarack Application, Customer/User shall mean not only the Distributors but also the CFA, Principal /Company’s users, Pharmarack’s admin team, Medical Reps Doctors (in future roles can further expand based on use case).`}
      />
      <DisplayText
        text={`Obligations of Customer/User (“Distributors,  CFA, Principal/Company users, PR admin team, Medical Reps Doctors” etc)`}
        heading={true}
      />
      <DisplayText
        bulleted={true}
        text={`It will be necessary for the Customer/users to give consent on sharing its retailers data, product data, stock data, stock quantity and other data as mutually agreed between Pharmarack and the Customer/users. This will enable the Pharmarack Application to work as intended and fulfill the objectives of the Distributor. `}
      />
      <DisplayText
        bulleted={true}
        text={`It is incumbent on the Distributor, CFA, Pharmaceutical Company’s Users, Pharmarack’s admin team, Medical Reps Doctors to give consent and authorize Pharmarack to install its Application at the Distributors' server or other relevant accessible Infrastructure / location (with connectivity to server or relevant database or patch required for Pharmarack) to sync relevant data as a prerequisite for using the Pharmarack Application. The Distributor will be required to mandatorily confirm all the fields that can be synced by Pharmarack on regular basis.`}
      />
      <DisplayText
        bulleted={true}
        text={`The Pharmarack business methodology and also access to the Pharmarack Website or the Application or any other Pharmarack interface shall not be shared by the Distributor with any third party without taking prior consent from Pharmarack.`}
      />
      <DisplayText
        bulleted={true}
        text={`Pharmarack  may disclose or transfer User Information (as defined in the Privacy Policy) to its affiliates within and  in other countries, and You hereby consent to such transfer.`}
      />
      <DisplayText
        bulleted={true}
        text={`By accepting these Terms of Use and by registering on the Website, User give its consent to be contacted by Us and/or by our third party service providers.  You further consent to receive Calls, emails and messages (SMS) notifications and information from Us and from Third Party Service Providers including for promotions, discount and/or other service delivery related issues. `}
      />
      <DisplayText text={`Termination`} heading={true} />
      <DisplayText
        text={`Pharmarack may terminate use of the Application and Service at any time by giving notice of termination to you. We may terminate or suspend access immediately, without prior notice or liability, for any reason whatsoever, including without limitation if you breach the Terms.`}
      />
      <DisplayText
        text={`All provisions of the Terms which by their nature should survive termination shall survive termination, including, without limitation, ownership provisions, warranty disclaimers, indemnity and limitations of liability. We may terminate or suspend your account immediately, without prior notice or liability, for any reason whatsoever, including without limitation if you breach the Terms.`}
      />
      <DisplayText
        text={`Upon termination, (a) the rights and licenses granted to you herein shall terminate; (b) you must cease all use of the Software. If you wish to terminate your account, you may simply discontinue using the Service and Application.`}
      />
      <DisplayText
        text={`All provisions of the Terms which by their nature should survive termination shall survive termination, including, without limitation, ownership provisions, warranty disclaimers, indemnity and limitations of liability.`}
      />
      <DisplayText text={`Limitation of Liability`} heading={true} />
      <DisplayText
        bulleted={true}
        text={`In no event will Pharmarack be liable for any direct, indirect, special, punitive, exemplary or consequential losses or damages of whatsoever kind arising out of your use or access to the Application, including loss of profit or the like whether or not in the contemplation of the parties, whether based on breach of contract, tort (including negligence), product liability or otherwise.`}
      />
      <DisplayText
        bulleted={true}
        text={`Pharmarack is not liable to you for any damage or alteration to your equipment including but not limited to computer equipment, handheld device or mobile telephones as a result of the installation or use of the Application. `}
      />
      <DisplayText
        bulleted={true}
        text={`Nothing in these Appterms shall exclude or limit Pharmarack's liability for death or personal injury caused by negligence or for fraud or fraudulent misrepresentation or any other liability which cannot be excluded or limited under applicable law.`}
      />
      <DisplayText text={`Indemnity`} heading={true} />
      <DisplayText
        bulleted={true}
        text={`You agree to indemnify, defend and hold harmless Pharmarack and its affiliates, agents, respective employees, directors, officers, agents, managers, vendors and suppliers from and against any liability, losses, claims, damages, demands, investigations, inquiries, suits, costs and expenses (including legal fee and costs incidental thereto) asserted against or incurred, that arise out of or otherwise relating to your use of the Website and Application, including without limitation any obligation to be performed by you pursuant to these Terms. Further, you agree to hold Pharmarack harmless against any claims made by any third party due to, or arising out of or otherwise relating to your use of the Website or Application, any claim arising out of damage caused to third party by you, breach of these Terms by you, or your violation of any rights of another, including any intellectual property rights. Further, you agree to hold Pharmarack harmless against any claims made by any third party due to legal suits regarding the originality, copyright issues, your violation of any third party right, including without limitation any copyright, property, or privacy right. This defense and indemnification obligation will survive these Terms.`}
      />
      <DisplayText
        bulleted={true}
        text={`Notwithstanding anything to the contrary, our entire liability towards You under these Terms or otherwise shall only be in connection with refund of the money charged from you for any particular product or service, under which the unlikely liability arises.`}
      />
      <DisplayText text={`Governing Law`} heading={true} />
      <DisplayText
        text={`These Terms shall be governed and construed in accordance with the laws of India, without regard to its conflict of law provisions. `}
      />
      <DisplayText
        text={`Our failure to enforce any right or provision of these Terms will not be considered a waiver of those rights. If any provision of these Terms is held to be invalid or unenforceable by a court, the remaining provisions of these Terms will remain in effect. These Terms constitute the entire agreement between us regarding our Service and Application, and supersede and replace any prior agreements we might have between us regarding the Service and Application. `}
      />
      <DisplayText text={`Disclaimer of Warranties`} />
      <DisplayText
        text={`To the maximum extent permitted by law, and for the avoidance of doubt, save for section 2 of the Supply of Goods and Services Act 1982, Pharmarack hereby disclaims all implied warranties with regard to the Application. The Application and software are provided "as is" and "as available" without warranty of any kind.`}
      />
      <DisplayText text={`Links to Other Web Sites `} heading={true} />
      <DisplayText
        text={`Our Service may contain links to third-party web sites or services that are not owned or controlled by Pharmarack. `}
      />
      <DisplayText
        text={`Pharmarack has no control over, and assumes no responsibility for, the content, privacy policies, or practices of any third party web sites or services. You further acknowledge and agree that Pharmarack shall not be responsible or liable, directly or indirectly, for any damage or loss caused or alleged to be caused by or in connection with use of or reliance on any such content, goods or services available on or through any such web sites or services. `}
      />
      <DisplayText
        text={`We strongly advise you to read the terms and conditions and privacy policies of any third-party web sites or services that you visit. `}
      />
      <DisplayText text={`Changes`} heading={true} />
      <DisplayText
        text={`We reserve the right, at our sole discretion, to modify or replace these Terms at any time. If a revision is material we will try to provide at least 15 days notice prior to any new terms taking effect. What constitutes a material change will be determined at our sole discretion. `}
      />
      <DisplayText
        text={`By continuing to access or use our Service after those revisions become effective, you agree to be bound by the revised terms. If you do not agree to the new terms, please stop using the Service.`}
      />
      <DisplayText text={`Contact Us`} heading={true} />
      <DisplayText
        text={`If you have any questions about these Terms, please contact us at support.pharmconnect@pharmarack.com.`}
      />
    </ScrollView>
  );
};

export default TermsAndConditions;
