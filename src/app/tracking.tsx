
import { useAuth } from '@/auth/AuthContext';
import {
  getOperator,
  getVehicle,
} from '@/data/transportData';
import { db } from '@/firebase/config';
import { useLocalSearchParams, useRouter } from 'expo-router';
import {
  collection,
  onSnapshot,
  query,
  where,
} from 'firebase/firestore';
import { useEffect, useState } from 'react';
import {
  ActivityIndicator,
  Modal,
  Pressable,
  SafeAreaView,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from 'react-native';

type TrackingType = 'bus' | 'parcel';

export default function TrackingScreen() {
  const router = useRouter();
  const { user } = useAuth();

  const { type, tripId, reference } =
    useLocalSearchParams<{
      type?: string;
      tripId?: string;
      reference?: string;
    }>();

  const isParcel = type === 'parcel';

  const [bookings, setBookings] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [selectedBookingId, setSelectedBookingId] = useState('');
const [showMonitor, setShowMonitor] = useState(false);
  
  // Retrieve actual passenger bookings
  useEffect(() => {
    if (!user?.uid) {
      setBookings([]);
      setLoading(false);
      return;
    }

    setLoading(true);

    const bookingsQuery = query(
      collection(db, 'bookings'),
      where('passengerId', '==', user.uid)
    );

    const unsubscribe = onSnapshot(
      bookingsQuery,
      (snapshot) => {
        const results = snapshot.docs.map((doc) => ({
          id: doc.id,
          ...doc.data(),
        }));

        setBookings(results.reverse());
        setLoading(false);
      },
      (error) => {
        console.error('Tracking bookings error:', error);
        setLoading(false);
      }
    );

    return unsubscribe;
  }, [user?.uid]);

  // Select the requested journey or the latest booking
  const trip =
    bookings.find(
      (item) =>
        item.id === selectedBookingId ||
        item.tripId === selectedBookingId
    ) ||
    bookings.find(
      (item) =>
        item.id === tripId ||
        item.tripId === tripId
    ) ||
    bookings[0];

  const operator = trip?.operatorId
    ? getOperator(trip.operatorId)
    : undefined;

  const vehicle = trip?.vehicleId
    ? getVehicle(trip.vehicleId)
    : undefined;

  const bookingStatus =
    String(trip?.bookingStatus || trip?.status || '').toLowerCase();

  const isCompleted =
    bookingStatus.includes('completed');

  const isCancelled =
    bookingStatus.includes('cancelled');

  const statusLabel = isCancelled
    ? 'Cancelled'
    : isCompleted
      ? 'Completed'
      : 'Scheduled';

  const handleSelectJourney = (booking: any) => {
  setSelectedBookingId(booking.id);
  setShowMonitor(true);
};

  
  return (
    <SafeAreaView style={styles.safeArea}>
      <ScrollView
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.container}>
          {/* Header */}
          <View style={styles.header}>
            <Pressable
              style={styles.backButton}
              onPress={() => router.back()}
            >
              <Text style={styles.backIcon}>‹</Text>
            </Pressable>

            <Text style={styles.headerTitle}>
              {isParcel ? 'Track My Parcel' : 'Track My Bus'}
            </Text>

            <View style={styles.headerSpacer} />
          </View>

          {/* Loading */}
          {loading ? (
            <View style={styles.loadingContainer}>
              <ActivityIndicator size="large" color="#1976D2" />
              <Text style={styles.loadingText}>
                Loading your journeys...
              </Text>
            </View>
          ) : bookings.length === 0 ? (
            /* No bookings */
            <View style={styles.emptyContainer}>
              <Text style={styles.emptyBus}>
                {isParcel ? '📦' : '🚌'}
              </Text>

              <Text style={styles.emptyTitle}>
                No journeys available
              </Text>

              <Text style={styles.emptyText}>
                Your booked journeys will appear here.
                Book a trip first to access its tracking information.
              </Text>

              <Pressable
                style={styles.emptyButton}
                onPress={() => router.push('/')}
              >
                <Text style={styles.emptyButtonText}>
                  FIND A TRIP
                </Text>
              </Pressable>
            </View>
          ) : (
            /* Booked journeys */
            <View style={styles.selectorCard}>
              <Text style={styles.sectionTitle}>
                SELECT A JOURNEY
              </Text>

              <Text style={styles.selectorSubtitle}>
                Select a booked journey to open its monitor.
              </Text>

              {bookings.map((booking) => (
                <Pressable
                  key={booking.id}
                  style={styles.bookingOption}
                  onPress={() => handleSelectJourney(booking)}
                >
                  <View style={styles.bookingOptionText}>
                    <Text style={styles.bookingRoute}>
                      {booking.from || 'Departure'}
                      {' → '}
                      {booking.to || 'Destination'}
                    </Text>

                    <Text style={styles.bookingReference}>
                      {booking.bookingReference || booking.id}
                    </Text>
                  </View>

                  <Text style={styles.openMonitorText}>
                    OPEN MONITOR →
                  </Text>
                </Pressable>
              ))}
            </View>
          )}
        </View>
      </ScrollView>

      {/* JOURNEY MONITOR MODAL */}
      <Modal
        visible={showMonitor && !!trip}
        transparent
        animationType="slide"
        onRequestClose={() => setShowMonitor(false)}
      >
        <View style={styles.modalOverlay}>
          <View style={styles.monitorModal}>
            {/* Modal header */}
            <View style={styles.modalHeader}>
              <View style={{ flex: 1 }}>
                <Text style={styles.modalTitle}>
                  GODSPEED JOURNEY MONITOR
                </Text>

                <Text style={styles.modalSubtitle}>
                  {trip?.from || 'Departure'} → {trip?.to || 'Destination'}
                </Text>
              </View>

              <Pressable
                style={styles.modalClose}
                onPress={() => setShowMonitor(false)}
              >
                <Text style={styles.modalCloseText}>✕</Text>
              </Pressable>
            </View>

            <ScrollView
              showsVerticalScrollIndicator={false}
              contentContainerStyle={{ paddingBottom: 30 }}
            >
              {/* Journey identity */}
              <View style={styles.statusCard}>
                <View style={styles.statusTop}>
                  <View style={styles.statusDot} />

                  <Text style={styles.statusTopText}>
                    JOURNEY INFORMATION
                  </Text>

                  <Text style={styles.reference}>
                    {reference || trip?.bookingReference || 'BOOKING'}
                  </Text>
                </View>

                <Text style={styles.route}>
                  {trip?.from || 'Departure'}
                  {' → '}
                  {trip?.to || 'Destination'}
                </Text>

                <Text style={styles.operator}>
                  {operator?.displayName ||
                    operator?.name ||
                    trip?.operatorName ||
                    'Operator details unavailable'}
                </Text>
              </View>

              {/* GPS connection notice */}
              <View style={styles.gpsCard}>
                <View style={styles.gpsHeader}>
                  <Text style={styles.gpsIcon}>📍</Text>

                  <View style={{ flex: 1 }}>
                    <Text style={styles.gpsTitle}>
                      GPS NOT CONNECTED
                    </Text>

                    <Text style={styles.gpsSubtitle}>
                      Live vehicle monitoring is not yet activated.
                    </Text>
                  </View>

                  <View style={styles.gpsBadge}>
                    <Text style={styles.gpsBadgeText}>DEMO</Text>
                  </View>
                </View>

                <Text style={styles.gpsNotice}>
                  You can view your booked journey and travel
                  information below. Live vehicle position and
                  automatic tracking updates will be available
                  when operator GPS systems are integrated.
                </Text>
              </View>

              {/* Operator and vehicle */}
              <View style={styles.identityCard}>
                <View style={styles.identityRow}>
                  <View style={styles.identityBlock}>
                    <Text style={styles.identityLabel}>OPERATOR</Text>

                    <Text style={styles.identityValue}>
                      {operator?.displayName ||
                        operator?.name ||
                        trip?.operatorName ||
                        'Not assigned'}
                    </Text>
                  </View>

                  <View style={styles.identityDivider} />

                  <View style={styles.identityBlock}>
                    <Text style={styles.identityLabel}>VEHICLE</Text>

                    <Text style={styles.identityValue}>
                      {vehicle?.name ||
                        trip?.vehicleName ||
                        'Not assigned'}
                    </Text>
                  </View>
                </View>

                <View style={styles.tripIdentity}>
                  <Text style={styles.identityLabel}>TRIP ID</Text>
                  <Text style={styles.tripId}>
                    {trip?.tripId || trip?.id}
                  </Text>
                </View>

                <View style={styles.tripIdentity}>
                  <Text style={styles.identityLabel}>BOOKING REFERENCE</Text>
                  <Text style={styles.tripId}>
                    {trip?.bookingReference || trip?.id}
                  </Text>
                </View>
              </View>

              {/* Route preview */}
              <View style={styles.mapCard}>
                <View style={styles.mapHeader}>
                  <Text style={styles.mapTitle}>JOURNEY ROUTE</Text>
                  <Text style={styles.mapSubtitle}>Route preview</Text>
                </View>

                <View style={styles.mapGrid}>
                  <View style={styles.mapRoadOne} />
                  <View style={styles.mapRoadTwo} />
                  <View style={styles.mapRoadThree} />

                  <View style={styles.routeLine}>
                    <View style={styles.startPoint} />

                    <View style={styles.busPoint}>
                      <Text style={styles.busIcon}>
                        {isParcel ? '📦' : '🚌'}
                      </Text>
                    </View>

                    <View style={styles.endPoint} />
                  </View>

                  <View style={styles.routeLabels}>
                    <Text style={styles.routeLabel}>
                      {trip?.from || 'Departure'}
                    </Text>

                    <Text style={styles.routeLabel}>
                      {trip?.to || 'Destination'}
                    </Text>
                  </View>
                </View>

                <View style={styles.mapFooter}>
                  <Text style={styles.mapFooterText}>
                    Demonstration route · Not live GPS
                  </Text>
                </View>
              </View>

              {/* Journey information */}
              <View style={styles.infoCard}>
                <View style={styles.infoBlock}>
                  <Text style={styles.infoLabel}>DEPARTURE</Text>

                  <Text style={styles.infoValue}>
                    {trip?.departure || 'Not specified'}
                  </Text>

                  <Text style={styles.infoSmall}>
                    {trip?.date || 'Date unavailable'}
                  </Text>
                </View>

                <View style={styles.verticalDivider} />

                <View style={styles.infoBlock}>
                  <Text style={styles.infoLabel}>ARRIVAL</Text>

                  <Text style={styles.infoValue}>
                    {trip?.arrival || 'Not specified'}
                  </Text>

                  <Text style={styles.infoSmall}>Expected time</Text>
                </View>
              </View>

              {/* Booking details */}
              <View style={styles.detailsCard}>
                <Text style={styles.sectionTitle}>BOOKING DETAILS</Text>

                <View style={styles.detailRow}>
                  <Text style={styles.detailLabel}>Passenger</Text>
                  <Text style={styles.detailValue}>
                    {trip?.passengerName || 'Not specified'}
                  </Text>
                </View>

                <View style={styles.detailRow}>
                  <Text style={styles.detailLabel}>Passengers</Text>
                  <Text style={styles.detailValue}>
                    {trip?.passengers || 1}
                  </Text>
                </View>

                <View style={styles.detailRow}>
                  <Text style={styles.detailLabel}>Seat(s)</Text>
                  <Text style={styles.detailValue}>
                    {Array.isArray(trip?.seats)
                      ? trip.seats.join(', ')
                      : trip?.seats || 'Not assigned'}
                  </Text>
                </View>

                <View style={styles.detailRow}>
                  <Text style={styles.detailLabel}>Booking status</Text>
                  <Text style={styles.detailValue}>{statusLabel}</Text>
                </View>

                <View style={styles.detailRow}>
                  <Text style={styles.detailLabel}>Payment</Text>
                  <Text style={styles.detailValue}>
                    {trip?.paymentMode === 'demo'
                      ? 'Demonstration payment'
                      : trip?.paymentStatus || 'Not specified'}
                  </Text>
                </View>

                <View style={styles.amountRow}>
                  <Text style={styles.amountLabel}>Booking amount</Text>
                  <Text style={styles.amountValue}>
                    {Number(trip?.totalAmount || 0).toLocaleString()} FCFA
                  </Text>
                </View>
              </View>

              {/* Journey timeline */}
              <View style={styles.journeyCard}>
                <Text style={styles.sectionTitle}>JOURNEY PROGRESS</Text>

                <View style={styles.journeyRow}>
                  <View style={styles.journeyPoint}>
                    <View style={styles.journeyDot} />
                    <View style={styles.journeyLine} />
                  </View>

                  <View style={styles.journeyContent}>
                    <Text style={styles.journeyCity}>
                      {trip?.from || 'Departure'}
                    </Text>

                    <Text style={styles.journeyTime}>
                      Departure: {trip?.departure || 'Not specified'}
                    </Text>
                  </View>
                </View>

                <View style={styles.journeyRow}>
                  <View style={styles.journeyPoint}>
                    <View style={styles.journeyEndDot} />
                  </View>

                  <View style={styles.journeyContent}>
                    <Text style={styles.journeyCity}>
                      {trip?.to || 'Destination'}
                    </Text>

                    <Text style={styles.journeyTime}>
                      Arrival: {trip?.arrival || 'Not specified'}
                    </Text>
                  </View>
                </View>

                <Text style={styles.timelineNotice}>
                  Journey progress updates will be activated
                  when live operator tracking is connected.
                </Text>
              </View>

              {/* Smart tracking features */}
              <View style={styles.smartTrackingCard}>
                <Text style={styles.smartTrackingTitle}>
                  GODSPEED SMART TRACKING
                </Text>

                <Text style={styles.smartTrackingSubtitle}>
                  Upcoming passenger tracking capabilities
                </Text>

                {[
                  {
                    icon: '📍',
                    title: 'Vehicle Location',
                    description:
                      'View the vehicle position and movement along its route.',
                  },
                  {
                    icon: '🚦',
                    title: 'Speed Monitoring',
                    description:
                      'Monitor vehicle speed during the journey.',
                  },
                  {
                    icon: '🗺️',
                    title: 'Route & Journey Progress',
                    description:
                      'Follow the route, upcoming stops and journey progress.',
                  },
                  {
                    icon: '⏱️',
                    title: 'Estimated Arrival',
                    description:
                      'Receive arrival estimates based on live journey data.',
                  },
                ].map((feature, index) => (
                  <View key={index} style={styles.trackingFeature}>
                    <Text style={styles.trackingIcon}>{feature.icon}</Text>

                    <View style={styles.trackingFeatureText}>
                      <Text style={styles.trackingFeatureTitle}>
                        {feature.title}
                      </Text>

                      <Text style={styles.trackingFeatureDescription}>
                        {feature.description}
                      </Text>
                    </View>

                    <Text style={styles.trackingComing}>PLANNED</Text>
                  </View>
                ))}

                <Text style={styles.trackingNotice}>
                  Live GPS and vehicle monitoring will be activated
                  when operator tracking systems are connected.
                </Text>
              </View>

              <Text style={styles.updated}>
                Your booking information is retrieved from
                your passenger account.
              </Text>
            </ScrollView>
          </View>
        </View>
      </Modal>
    </SafeAreaView>
  );

}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: '#F5F7FA',
  },

  scrollContent: {
    paddingBottom: 35,
  },

  container: {
    flex: 1,
    paddingHorizontal: 18,
  },

  header: {
    height: 58,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },

  backButton: {
    width: 42,
    height: 42,
    borderRadius: 14,
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: '#E8ECF1',
    alignItems: 'center',
    justifyContent: 'center',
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

  loadingContainer: {
    paddingTop: 100,
    alignItems: 'center',
  },

  loadingText: {
    marginTop: 12,
    fontSize: 12,
    color: '#647386',
  },

  emptyContainer: {
    alignItems: 'center',
    paddingHorizontal: 25,
    paddingTop: 90,
  },

  emptyBus: {
    fontSize: 45,
    marginBottom: 15,
  },

  emptyTitle: {
    fontSize: 20,
    fontWeight: '900',
    color: '#0B1F3A',
  },

  emptyText: {
    textAlign: 'center',
    marginTop: 8,
    color: '#8491A2',
    fontSize: 12,
    lineHeight: 19,
  },

  emptyButton: {
    marginTop: 22,
    backgroundColor: '#0B1F3A',
    borderRadius: 14,
    paddingHorizontal: 25,
    paddingVertical: 14,
  },

  emptyButtonText: {
    color: '#FFFFFF',
    fontSize: 11,
    fontWeight: '900',
  },

  selectorCard: {
    marginTop: 12,
    backgroundColor: '#FFFFFF',
    borderRadius: 20,
    borderWidth: 1,
    borderColor: '#E7EBF0',
    padding: 16,
  },

  selectorSubtitle: {
    fontSize: 10,
    color: '#8491A2',
    marginTop: 4,
    marginBottom: 10,
  },

  bookingOption: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 12,
    borderWidth: 1,
    borderColor: '#E7EBF0',
    borderRadius: 12,
    marginTop: 8,
  },

  bookingSelected: {
    borderColor: '#1976D2',
    backgroundColor: '#F1F7FD',
  },

  bookingOptionText: {
    flex: 1,
  },

  bookingRoute: {
    fontSize: 12,
    fontWeight: '900',
    color: '#182B43',
  },

  bookingReference: {
    fontSize: 9,
    color: '#8491A2',
    marginTop: 4,
  },
  openMonitorText: {
    fontSize: 9,
    fontWeight: '900',
    color: '#1976D2',
    marginLeft: 8,
  },
  selectionCircle: {
    width: 19,
    height: 19,
    borderRadius: 10,
    borderWidth: 1.5,
    borderColor: '#AAB5C2',
    alignItems: 'center',
    justifyContent: 'center',
  },

  selectionCircleActive: {
    borderColor: '#1976D2',
  },

  selectionInner: {
    width: 9,
    height: 9,
    borderRadius: 5,
    backgroundColor: '#1976D2',
  },

  statusCard: {
    backgroundColor: '#0B1F3A',
    borderRadius: 22,
    padding: 20,
    marginTop: 12,
  },

  statusTop: {
    flexDirection: 'row',
    alignItems: 'center',
  },

  statusDot: {
    width: 7,
    height: 7,
    borderRadius: 4,
    backgroundColor: '#F5B942',
    marginRight: 7,
  },

  statusTopText: {
    color: '#FFFFFF',
    fontSize: 9,
    fontWeight: '900',
    letterSpacing: 0.7,
  },

  reference: {
    marginLeft: 'auto',
    color: '#AEBACC',
    fontSize: 9,
    fontWeight: '700',
    maxWidth: 130,
  },

  route: {
    marginTop: 16,
    color: '#FFFFFF',
    fontSize: 21,
    fontWeight: '900',
  },

  operator: {
    marginTop: 7,
    color: '#AEBACC',
    fontSize: 11,
    fontWeight: '700',
  },

  gpsCard: {
    marginTop: 14,
    backgroundColor: '#FFF8E9',
    borderRadius: 18,
    padding: 15,
    borderWidth: 1,
    borderColor: '#F0D9A8',
  },

  gpsHeader: {
    flexDirection: 'row',
    alignItems: 'center',
  },

  gpsIcon: {
    fontSize: 25,
    marginRight: 10,
  },

  gpsTitle: {
    fontSize: 11,
    fontWeight: '900',
    color: '#79500B',
  },

  gpsSubtitle: {
    fontSize: 10,
    color: '#806B43',
    marginTop: 4,
  },

  gpsBadge: {
    backgroundColor: '#F0E0BD',
    paddingHorizontal: 8,
    paddingVertical: 5,
    borderRadius: 7,
  },

  gpsBadgeText: {
    color: '#79500B',
    fontSize: 8,
    fontWeight: '900',
  },

  gpsNotice: {
    marginTop: 12,
    fontSize: 10,
    lineHeight: 16,
    color: '#725C37',
  },

  identityCard: {
    marginTop: 14,
    backgroundColor: '#FFFFFF',
    borderRadius: 20,
    borderWidth: 1,
    borderColor: '#E7EBF0',
    padding: 16,
  },

  identityRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },

  identityBlock: {
    flex: 1,
  },

  identityDivider: {
    width: 1,
    height: 36,
    backgroundColor: '#E8ECF0',
    marginHorizontal: 12,
  },

  identityLabel: {
    fontSize: 9,
    color: '#8B97A6',
    fontWeight: '900',
    letterSpacing: 0.6,
  },

  identityValue: {
    marginTop: 5,
    fontSize: 13,
    color: '#182B43',
    fontWeight: '900',
  },

  tripIdentity: {
    marginTop: 14,
    paddingTop: 12,
    borderTopWidth: 1,
    borderTopColor: '#EEF1F4',
  },

  tripId: {
    marginTop: 4,
    fontSize: 11,
    color: '#516176',
    fontWeight: '800',
  },

  mapCard: {
    marginTop: 14,
    backgroundColor: '#E8EDF2',
    borderRadius: 22,
    overflow: 'hidden',
  },

  mapHeader: {
    paddingHorizontal: 16,
    paddingTop: 15,
  },

  mapTitle: {
    fontSize: 11,
    fontWeight: '900',
    color: '#0B1F3A',
  },

  mapSubtitle: {
    fontSize: 9,
    color: '#647386',
    marginTop: 3,
  },

  mapGrid: {
    height: 190,
    position: 'relative',
  },

  mapRoadOne: {
    position: 'absolute',
    width: '140%',
    height: 1,
    backgroundColor: '#D2D9E0',
    top: 45,
    left: -40,
    transform: [{ rotate: '18deg' }],
  },

  mapRoadTwo: {
    position: 'absolute',
    width: '140%',
    height: 1,
    backgroundColor: '#D2D9E0',
    top: 110,
    left: -40,
    transform: [{ rotate: '-14deg' }],
  },

  mapRoadThree: {
    position: 'absolute',
    width: '120%',
    height: 1,
    backgroundColor: '#D2D9E0',
    top: 160,
    left: -20,
    transform: [{ rotate: '8deg' }],
  },

  routeLine: {
    position: 'absolute',
    left: 35,
    right: 35,
    top: 82,
    height: 4,
    backgroundColor: '#0B1F3A',
    borderRadius: 3,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },

  startPoint: {
    width: 12,
    height: 12,
    borderRadius: 6,
    backgroundColor: '#FFFFFF',
    borderWidth: 3,
    borderColor: '#0B1F3A',
  },

  busPoint: {
    width: 45,
    height: 45,
    borderRadius: 23,
    backgroundColor: '#FFFFFF',
    alignItems: 'center',
    justifyContent: 'center',
  },

  busIcon: {
    fontSize: 22,
  },

  endPoint: {
    width: 12,
    height: 12,
    borderRadius: 6,
    backgroundColor: '#FFFFFF',
    borderWidth: 3,
    borderColor: '#0B1F3A',
  },

  routeLabels: {
    position: 'absolute',
    left: 28,
    right: 28,
    top: 113,
    flexDirection: 'row',
    justifyContent: 'space-between',
  },

  routeLabel: {
    fontSize: 10,
    color: '#516176',
    fontWeight: '900',
  },

  mapFooter: {
    backgroundColor: '#DDE5EC',
    padding: 10,
    alignItems: 'center',
  },

  mapFooterText: {
    fontSize: 9,
    color: '#516176',
    fontWeight: '800',
  },

  infoCard: {
    marginTop: 14,
    backgroundColor: '#FFFFFF',
    borderRadius: 20,
    borderWidth: 1,
    borderColor: '#E7EBF0',
    minHeight: 105,
    flexDirection: 'row',
    alignItems: 'center',
  },

  infoBlock: {
    flex: 1,
    paddingHorizontal: 15,
    paddingVertical: 16,
  },

  infoLabel: {
    fontSize: 9,
    color: '#8B97A6',
    fontWeight: '900',
  },

  infoValue: {
    marginTop: 6,
    fontSize: 18,
    color: '#0B1F3A',
    fontWeight: '900',
  },

  infoSmall: {
    fontSize: 9,
    color: '#8491A2',
    marginTop: 4,
  },

  verticalDivider: {
    width: 1,
    height: 55,
    backgroundColor: '#E8ECF0',
  },

  detailsCard: {
    marginTop: 14,
    backgroundColor: '#FFFFFF',
    borderRadius: 20,
    borderWidth: 1,
    borderColor: '#E7EBF0',
    padding: 17,
  },

  sectionTitle: {
    fontSize: 12,
    color: '#0B1F3A',
    fontWeight: '900',
    letterSpacing: 0.5,
  },

  detailRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 11,
    borderBottomWidth: 1,
    borderBottomColor: '#EEF1F4',
  },

  detailLabel: {
    fontSize: 11,
    color: '#8491A2',
  },

  detailValue: {
    fontSize: 11,
    color: '#182B43',
    fontWeight: '800',
    maxWidth: '60%',
    textAlign: 'right',
  },

  amountRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingTop: 15,
  },

  amountLabel: {
    fontSize: 11,
    color: '#516176',
    fontWeight: '800',
  },

  amountValue: {
    fontSize: 16,
    color: '#0B1F3A',
    fontWeight: '900',
  },

  journeyCard: {
    marginTop: 14,
    backgroundColor: '#FFFFFF',
    borderRadius: 20,
    borderWidth: 1,
    borderColor: '#E7EBF0',
    padding: 17,
  },

  journeyRow: {
    flexDirection: 'row',
    minHeight: 55,
  },

  journeyPoint: {
    width: 18,
    alignItems: 'center',
  },

  journeyDot: {
    width: 10,
    height: 10,
    borderRadius: 5,
    backgroundColor: '#0B1F3A',
  },

  journeyEndDot: {
    width: 10,
    height: 10,
    borderRadius: 5,
    backgroundColor: '#FFFFFF',
    borderWidth: 3,
    borderColor: '#0B1F3A',
  },

  journeyLine: {
    flex: 1,
    width: 1,
    backgroundColor: '#D7DEE6',
    marginTop: 4,
  },

  journeyContent: {
    marginLeft: 10,
    paddingBottom: 12,
    flex: 1,
  },

  journeyCity: {
    fontSize: 13,
    color: '#182B43',
    fontWeight: '900',
  },

  journeyTime: {
    marginTop: 4,
    fontSize: 10,
    color: '#8491A2',
  },

  timelineNotice: {
    marginTop: 8,
    fontSize: 10,
    lineHeight: 16,
    color: '#647386',
    backgroundColor: '#F5F7FA',
    padding: 11,
    borderRadius: 10,
  },

  smartTrackingCard: {
    marginTop: 14,
    backgroundColor: '#FFFFFF',
    borderRadius: 20,
    borderWidth: 1,
    borderColor: '#E7EBF0',
    padding: 16,
  },

  smartTrackingTitle: {
    fontSize: 12,
    fontWeight: '900',
    color: '#0B1F3A',
    letterSpacing: 0.7,
  },

  smartTrackingSubtitle: {
    fontSize: 10,
    color: '#8491A2',
    marginTop: 5,
    marginBottom: 12,
  },

  trackingFeature: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 12,
    borderTopWidth: 1,
    borderTopColor: '#EEF1F4',
  },

  trackingIcon: {
    fontSize: 21,
    width: 35,
  },

  trackingFeatureText: {
    flex: 1,
    paddingRight: 5,
  },

  trackingFeatureTitle: {
    fontSize: 11,
    fontWeight: '900',
    color: '#182B43',
  },

  trackingFeatureDescription: {
    fontSize: 9,
    color: '#8491A2',
    marginTop: 3,
    lineHeight: 14,
  },

  trackingComing: {
    fontSize: 7,
    fontWeight: '900',
    color: '#64748B',
    backgroundColor: '#EEF2F6',
    paddingHorizontal: 6,
    paddingVertical: 5,
    borderRadius: 6,
  },

  trackingNotice: {
    marginTop: 10,
    fontSize: 9,
    lineHeight: 15,
    color: '#64748B',
    backgroundColor: '#F5F7FA',
    padding: 10,
    borderRadius: 10,
  },

  updated: {
    textAlign: 'center',
    marginTop: 15,
    color: '#97A2B0',
    fontSize: 9,
    lineHeight: 14,
  },
    modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.65)',
    justifyContent: 'flex-end',
  },

  monitorModal: {
    backgroundColor: '#F5F7FA',
    height: '94%',
    borderTopLeftRadius: 25,
    borderTopRightRadius: 25,
    paddingHorizontal: 18,
    paddingTop: 15,
    overflow: 'hidden',
  },

  modalHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingBottom: 15,
    borderBottomWidth: 1,
    borderBottomColor: '#E1E6EC',
    marginBottom: 14,
  },

  modalTitle: {
    fontSize: 13,
    fontWeight: '900',
    color: '#0B1F3A',
  },

  modalSubtitle: {
    fontSize: 11,
    color: '#647386',
    marginTop: 4,
  },

  modalClose: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: '#E8EDF2',
    alignItems: 'center',
    justifyContent: 'center',
  },

  modalCloseText: {
    fontSize: 17,
    fontWeight: '900',
    color: '#0B1F3A',
  },
});
