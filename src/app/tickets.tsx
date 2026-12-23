
import { useAuth } from '@/auth/AuthContext';
import { db } from '@/firebase/config';
import { useRouter } from 'expo-router';
import {
  collection,
  onSnapshot,
  query,
  where,
} from 'firebase/firestore';
import { useEffect, useState } from 'react';
import {
  ActivityIndicator,
  Pressable,
  SafeAreaView,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from 'react-native';

export default function TicketsScreen() {
  const router = useRouter();
  const { user } = useAuth();

  const [tickets, setTickets] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!user?.uid) {
      setTickets([]);
      setLoading(false);
      return;
    }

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

        setTickets(results.reverse());
        setLoading(false);
      },
      (error) => {
        console.error('Tickets loading error:', error);
        setLoading(false);
      }
    );

    return unsubscribe;
  }, [user?.uid]);

  return (
    <SafeAreaView style={styles.safeArea}>
      <View style={styles.container}>
        <View style={styles.header}>
          <Text style={styles.title}>My Tickets</Text>
          <Text style={styles.subtitle}>Mes billets</Text>
        </View>

        {loading ? (
          <ActivityIndicator size="large" color="#1976D2" />
        ) : tickets.length === 0 ? (
          <View style={styles.emptyCard}>
            <Text style={styles.icon}>🎟️</Text>
            <Text style={styles.emptyTitle}>No tickets yet</Text>
            <Text style={styles.emptyText}>
              Your booked trips will appear here.
            </Text>

            <Pressable
              style={styles.button}
              onPress={() => router.push('/')}
            >
              <Text style={styles.buttonText}>FIND A TRIP</Text>
            </Pressable>
          </View>
        ) : (
          <ScrollView showsVerticalScrollIndicator={false}>
            {tickets.map((ticket) => (
              <View key={ticket.id} style={styles.ticketCard}>
                <View style={styles.cardHeader}>
                  <Text style={styles.reference}>
                    {ticket.bookingReference || 'Booking'}
                  </Text>
                  <Text style={styles.demoBadge}>PAID</Text>
                </View>

                <Text style={styles.route}>
                  {ticket.from || 'Departure'} → {ticket.to || 'Destination'}
                </Text>

                <Text style={styles.detail}>
                  Date: {ticket.date || 'Not specified'}
                </Text>

                <Text style={styles.detail}>
                  Seat(s): {ticket.seats || 'Not assigned'}
                </Text>

                <Text style={styles.detail}>
                  Passengers: {ticket.passengers || 1}
                </Text>

                <Text style={styles.amount}>
                  {Number(ticket.totalAmount || 0).toLocaleString()} FCFA
                </Text>

                <Text style={styles.paymentStatus}>
                  DEMO PAYMENT — NOT CHARGED
                </Text>

                <Pressable
                  style={styles.button}
                  onPress={() =>
                    router.push({
                      pathname: '/ticket',
                      params: {
                        bookingReference: ticket.bookingReference || '',
                        tripId: ticket.tripId || '',
                        operatorId: ticket.operatorId || '',
                        from: ticket.from || '',
                        to: ticket.to || '',
                        date: ticket.date || '',
                        passengers: String(ticket.passengers || 1),
                        departure: ticket.departure || '',
                        arrival: ticket.arrival || '',
                        seats: ticket.seats || '',
                        total: String(ticket.totalAmount || 0),
                        fullName: ticket.passengerName || '',
                        phone: ticket.passengerPhone || '',
                        paymentMethod: ticket.paymentMethod || 'card',
                      },
                    })
                  }
                >
                  <Text style={styles.buttonText}>
                    VIEW DIGITAL TICKET →
                  </Text>
                </Pressable>
              </View>
            ))}
          </ScrollView>
        )}
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: '#F5F7FA',
  },
  container: {
    flex: 1,
    paddingHorizontal: 16,
  },
  header: {
    paddingTop: 12,
    paddingBottom: 20,
  },
  title: {
    fontSize: 24,
    fontWeight: '900',
    color: '#0B1F3A',
  },
  subtitle: {
    fontSize: 10,
    color: '#7B899A',
    marginTop: 2,
  },
  emptyCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 22,
    padding: 30,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#E5EAF0',
  },
  icon: {
    fontSize: 42,
    marginBottom: 15,
  },
  emptyTitle: {
    fontSize: 18,
    fontWeight: '900',
    color: '#0B1F3A',
  },
  emptyText: {
    fontSize: 11,
    color: '#7B899A',
    marginTop: 7,
    textAlign: 'center',
  },
  ticketCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 18,
    padding: 17,
    marginBottom: 13,
    borderWidth: 1,
    borderColor: '#E5EAF0',
  },
  cardHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  reference: {
    fontSize: 12,
    fontWeight: '900',
    color: '#0B1F3A',
  },
  demoBadge: {
    backgroundColor: '#FFF1D6',
    color: '#986000',
    fontSize: 9,
    fontWeight: '900',
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderRadius: 10,
    overflow: 'hidden',
  },
  route: {
    fontSize: 19,
    fontWeight: '900',
    color: '#1976D2',
    marginTop: 15,
    marginBottom: 12,
  },
  detail: {
    fontSize: 12,
    color: '#647386',
    marginBottom: 6,
  },
  amount: {
    fontSize: 17,
    fontWeight: '900',
    color: '#0B1F3A',
    marginTop: 10,
  },
  paymentStatus: {
    fontSize: 9,
    fontWeight: '800',
    color: '#986000',
    marginTop: 5,
  },
  button: {
    marginTop: 16,
    minHeight: 48,
    paddingHorizontal: 20,
    borderRadius: 14,
    backgroundColor: '#0B1F3A',
    alignItems: 'center',
    justifyContent: 'center',
  },
  buttonText: {
    color: '#FFFFFF',
    fontSize: 11,
    fontWeight: '900',
    letterSpacing: 0.8,
  },
});
