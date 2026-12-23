
import { useRouter } from 'expo-router';
import {
  Pressable,
  SafeAreaView,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from 'react-native';

const sections = [
  {
    title: '1. About this policy',
    body: 'This Privacy Policy explains how GodSpeed Mobility collects, uses, stores and protects information when you use our passenger application and related transport services.',
  },
  {
    title: '2. Information we collect',
    body: `Depending on how you use GodSpeed Mobility, we may collect:

• Account information: your name, phone number, email address and account identification details.
• Profile information: personal details you provide when creating or updating your passenger profile.
• Booking information: selected trips, departure and destination details, travel dates, seat selections, booking references, ticket information and booking status.
• Contact information: details needed to manage bookings and communicate with passengers.
• Identity verification information: document type and images submitted when verification is required. These may include National Identity Cards, driving licences, passports or other accepted identification documents.
• Service records: information associated with your use of bookings and other available platform services.

We collect information that you provide directly and information generated through your use of the platform.`,
  },
  {
    title: '3. Account registration and authentication',
    body: 'GodSpeed Mobility uses Firebase services to support account authentication and related account operations. Information associated with your account may be processed to register you, authenticate access, maintain your account and protect the platform against unauthorized use. You are responsible for keeping your account credentials secure and ensuring that the information you provide is accurate.',
  },
  {
    title: '4. Bookings, trips and tickets',
    body: 'When you search for or book a journey, we process relevant booking information to reserve seats, manage trips, generate booking references and tickets, and provide access to your journey records. Relevant passenger and booking details may be made available to the transport operator responsible for fulfilling your booking and to authorized GodSpeed Mobility administrators for service management, customer assistance and operational purposes.',
  },
  {
    title: '5. Identity verification and documents',
    body: 'GodSpeed Mobility may require passengers to submit identity documents to support passenger verification and platform security. Depending on the document selected, you may be asked to provide a passport, National Identity Card, driving licence or another accepted document. Some document types require images of both the front and back. Submitted documents and related verification information may be uploaded to and stored using Cloudinary infrastructure. Authorized GodSpeed Mobility administrators may access these documents to review submissions and approve or reject verification requests. Identity documents are used for verification and related security purposes and are not intended to be displayed publicly to other passengers.',
  },
  {
    title: '6. Location and journey tracking',
    body: 'GodSpeed Mobility includes a passenger journey-tracking interface intended to help passengers monitor their booked journeys. Live vehicle GPS tracking and associated live information, such as vehicle position and speed, are not currently connected. The tracking interface may therefore display journey and booking information without providing a live vehicle location. When live tracking is introduced, relevant location information may be processed to provide journey monitoring and related transport services. This policy will be updated to explain applicable location collection and use before that functionality is introduced.',
  },
  {
    title: '7. Payments and financial transactions',
    body: 'GodSpeed Mobility payment processing is currently pending implementation. Any payment-related demonstration currently presented in the application is not a completed live payment service. The platform does not currently represent demonstration transactions as confirmed real payments. When live payment functionality is introduced, relevant payment information may be processed through supported payment providers to initiate, verify and record transactions. This policy will be updated to identify the applicable payment arrangements and information practices before live payment processing is introduced.',
  },
  {
    title: '8. How we use information',
    body: `We may use collected information to:

• Create, authenticate and manage passenger accounts.
• Process and manage trip bookings and reservations.
• Provide tickets, booking references and journey information.
• Verify passenger identities and review submitted documents.
• Communicate booking updates and provide customer support.
• Maintain platform security and investigate suspected misuse.
• Operate, maintain and improve GodSpeed Mobility services.
• Meet applicable legal and regulatory obligations.

We use information for purposes related to providing and protecting the services you request.`,
  },
  {
    title: '9. Third-party services and information sharing',
    body: 'GodSpeed Mobility relies on selected third-party infrastructure providers to operate parts of the platform. These include Firebase for authentication and application database services, and Cloudinary for the storage and delivery of uploaded identity-document images. Information may also be shared with authorized transport operators when necessary to fulfil bookings, and with authorized administrators when necessary to manage the platform, review identity documents or provide support. Third-party providers process information in connection with the services they provide. Their own privacy policies and applicable terms may also apply. GodSpeed Mobility does not intend to sell passengers’ personal information.',
  },
  {
    title: '10. Data storage, retention and security',
    body: 'Account, booking and related service information is maintained using the platform’s connected infrastructure, including Firebase services. Submitted identity documents may be stored through Cloudinary. We apply reasonable technical and organizational measures intended to protect information against unauthorized access, disclosure, alteration, loss or misuse. Information is retained for as long as reasonably necessary to provide the services, maintain relevant account and booking records, complete verification processes, address disputes and meet applicable legal obligations. Retention periods may depend on the type of information and the purpose for which it was collected. No online storage or transmission system can be guaranteed to be completely secure.',
  },
  {
    title: '11. Your privacy choices and requests',
    body: 'You can update supported personal information through the Edit Profile section of the application and manage available account preferences through Settings. You may also contact GodSpeed Mobility through the application’s support section to ask questions about your personal information, request access to relevant information, or request correction or deletion where applicable. Some information may need to be retained where required for legitimate operational, security or legal purposes. We may need to verify your identity before acting on a privacy request.',
  },
  {
    title: '12. Children’s privacy',
    body: 'GodSpeed Mobility is not designed to knowingly collect personal information from children without appropriate authorization. Where a passenger is not legally able to provide consent independently, a parent or legal guardian should be involved as required by applicable law.',
  },
  {
    title: '13. Changes to this policy',
    body: 'We may update this Privacy Policy when our services, technology, data practices or legal obligations change. Updated versions will be published on our public privacy policy page with a revised update date. We encourage users to review this page periodically.',
  },
  {
    title: '14. Contact GodSpeed Mobility',
    body: 'If you have questions, concerns or requests relating to this Privacy Policy or the handling of your personal information, please contact the GodSpeed Mobility support team through the support section of the passenger application.',
  },
];

export default function PrivacyScreen() {
  const router = useRouter();

  return (
    <SafeAreaView style={styles.safeArea}>
      <ScrollView
        contentContainerStyle={styles.container}
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.header}>
          <Pressable
            style={styles.backButton}
            onPress={() => router.back()}
          >
            <Text style={styles.backIcon}>‹</Text>
          </Pressable>

          <Text style={styles.headerTitle}>Privacy Policy</Text>

          <View style={styles.headerSpacer} />
        </View>

        <View style={styles.intro}>
          <View style={styles.lockIcon}>
            <Text style={styles.lockText}>🔒</Text>
          </View>

          <Text style={styles.title}>Your privacy matters</Text>

          <Text style={styles.subtitle}>
            Learn how GodSpeed Mobility collects, uses, stores and
            protects information associated with your account and
            use of our transport services.
          </Text>

          <Text style={styles.updated}>
            Last updated: December 23, 2026
          </Text>
        </View>

        {sections.map((section) => (
          <View key={section.title} style={styles.section}>
            <Text style={styles.sectionTitle}>
              {section.title}
            </Text>

            <View style={styles.card}>
              <Text style={styles.body}>{section.body}</Text>
            </View>
          </View>
        ))}

        <Text style={styles.footer}>GODSPEED MOBILITY</Text>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: '#F5F7FA',
  },
  container: {
    paddingHorizontal: 18,
    paddingBottom: 35,
  },
  header: {
    minHeight: 58,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  backButton: {
    width: 42,
    height: 42,
    borderRadius: 14,
    backgroundColor: '#FFFFFF',
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1,
    borderColor: '#E8ECF1',
  },
  backIcon: {
    fontSize: 30,
    lineHeight: 32,
    color: '#0B1F3A',
    marginTop: -3,
  },
  headerTitle: {
    fontSize: 18,
    fontWeight: '900',
    color: '#0B1F3A',
  },
  headerSpacer: {
    width: 42,
  },
  intro: {
    alignItems: 'center',
    paddingTop: 24,
    paddingBottom: 25,
  },
  lockIcon: {
    width: 62,
    height: 62,
    borderRadius: 20,
    backgroundColor: '#E8F1FB',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 13,
  },
  lockText: {
    fontSize: 25,
  },
  title: {
    fontSize: 23,
    fontWeight: '900',
    color: '#0B1F3A',
    textAlign: 'center',
  },
  subtitle: {
    fontSize: 11,
    color: '#7B899A',
    lineHeight: 17,
    textAlign: 'center',
    marginTop: 7,
  },
  updated: {
    fontSize: 10,
    color: '#8793A2',
    marginTop: 12,
  },
  section: {
    marginBottom: 17,
  },
  sectionTitle: {
    fontSize: 13,
    fontWeight: '900',
    color: '#0B1F3A',
    marginBottom: 8,
    marginLeft: 3,
  },
  card: {
    backgroundColor: '#FFFFFF',
    borderRadius: 20,
    borderWidth: 1,
    borderColor: '#E7EBF0',
    padding: 17,
  },
  body: {
    fontSize: 12,
    color: '#526274',
    lineHeight: 20,
  },
  footer: {
    textAlign: 'center',
    marginTop: 12,
    fontSize: 9,
    color: '#A4AEBA',
    fontWeight: '900',
    letterSpacing: 1.5,
  },
});
