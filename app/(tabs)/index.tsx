import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';
import { BlurView } from 'expo-blur';
import React from 'react';
import { ScrollView, StyleSheet, TouchableOpacity, View } from 'react-native';

export default function HomeScreen() {
  return (
    <ScrollView style={styles.fullScreen} contentContainerStyle={styles.screen}>
      <ThemedView style={styles.card}>
        <ThemedText type="title" style={styles.headerTitle}>
          22-day streak
        </ThemedText>
        <ThemedText style={styles.headerSubtitle}>
          Keep a <ThemedText style={styles.pink}>60% or higher</ThemedText> check-in rate to
          qualify for monthly ad-revenue rewards from the carousel above. View your estimated
          payout below.
        </ThemedText>

        <View style={styles.statsRow}>
          <View style={styles.statBox}>
            <ThemedText style={styles.statPercent}>0%</ThemedText>
            <ThemedText style={styles.statLabel}>Check-In rate</ThemedText>
          </View>
          <View style={styles.statBox}>
            <ThemedText style={styles.statLarge}>33</ThemedText>
            <ThemedText style={styles.statLabel}>Longest streak</ThemedText>
          </View>
        </View>

        <View style={styles.rewardsList}>
          <View style={styles.rewardRow}>
            <View style={[styles.crown, { backgroundColor: '#FFD166' }]} />
            <View style={styles.rewardTextWrap}>
              <ThemedText style={styles.rewardTitle}>Legendary Rewards</ThemedText>
              <ThemedText style={styles.rewardSubtitle}>Upgrade to earn</ThemedText>
            </View>
            <BlurView intensity={90} tint="dark" style={styles.blurAmount}>
              <ThemedText style={styles.rewardAmountMuted}>$1,634</ThemedText>
            </BlurView>
          </View>

          <View style={[styles.rewardRow, styles.highlightRow]}>
            <View style={[styles.crown, { backgroundColor: '#E69CEF' }]} />
            <View style={styles.rewardTextWrap}>
              <ThemedText style={styles.rewardTitleWhite}>Phantom Rewards</ThemedText>
              <ThemedText style={styles.rewardSubtitleLight}>Est. payout • 3 Passes</ThemedText>
            </View>
            <ThemedText style={styles.rewardAmountPink}>$634</ThemedText>
          </View>

          <View style={styles.rewardRow}>
            <View style={[styles.crown, { backgroundColor: '#DDE7FF' }]} />
            <View style={styles.rewardTextWrap}>
              <ThemedText style={styles.rewardTitle}>Oracle Rewards</ThemedText>
              <ThemedText style={styles.rewardSubtitle}>Lifetime pass required</ThemedText>
            </View>
            <ThemedText style={styles.rewardAmountMuted}>$10,634</ThemedText>
          </View>

          <View style={styles.rewardRow}>
            <View style={[styles.crown, { backgroundColor: '#8FE3FF' }]} />
            <View style={styles.rewardTextWrap}>
              <ThemedText style={styles.rewardTitle}>Creator Rewards</ThemedText>
              <ThemedText style={styles.rewardSubtitle}>Earn FREE Gold Coins</ThemedText>
            </View>
            <ThemedText style={styles.rewardAmountBlue}>333</ThemedText>
          </View>
        </View>

        <ThemedText style={styles.nextCheckIn}>⏱️ Next Check-in 00:00:00</ThemedText>

        <TouchableOpacity style={styles.checkinButton} activeOpacity={0.8}>
          <ThemedText style={styles.checkinButtonText}>Check-In Now</ThemedText>
        </TouchableOpacity>
      </ThemedView>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  fullScreen: {
    flex: 1,
    backgroundColor: '#081638',
  },
  screen: {
    paddingHorizontal: 0,
    paddingTop: 0,
    alignItems: 'stretch',
    flexGrow: 1,
    justifyContent: 'flex-start',
  },
  card: {
    width: '100%',
    minHeight: '100%',
    backgroundColor: '#0F2B66',
    borderRadius: 28,
    paddingTop: 18,
    paddingHorizontal: 18,
    paddingBottom: 22,
    marginTop: 0,
  },
  headerTitle: {
    fontSize: 34,
    color: '#FFFFFF',
    marginBottom: 8,
  },
  headerSubtitle: {
    color: '#B6D0FF',
    fontSize: 13,
    lineHeight: 18,
    marginBottom: 18,
  },
  pink: {
    color: '#FF7ACD',
    fontWeight: '600',
  },
  statsRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    gap: 12,
    marginBottom: 18,
  },
  statBox: {
    flex: 1,
    backgroundColor: 'rgba(255,255,255,0.03)',
    padding: 12,
    borderRadius: 12,
    alignItems: 'center',
  },
  statPercent: {
    color: '#FFD166',
    fontSize: 26,
    fontWeight: '700',
  },
  statLarge: {
    color: '#7EE7FF',
    fontSize: 26,
    fontWeight: '700',
  },
  statLabel: {
    color: '#C9D8FF',
    fontSize: 12,
    marginTop: 6,
  },
  rewardsList: {
    marginTop: 6,
    marginBottom: 12,
  },
  blurAmount: {
    borderRadius: 8,
    overflow: 'hidden',
  },
  rewardRow: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 12,
    borderRadius: 14,
    marginBottom: 10,
    backgroundColor: 'rgba(255,255,255,0.02)',
  },
  highlightRow: {
    backgroundColor: '#9B5FD6',
    borderWidth: 2,
    borderColor: '#D17FFF',
  },
  crown: {
    width: 36,
    height: 36,
    borderRadius: 10,
    marginRight: 12,
  },
  rewardTextWrap: {
    flex: 1,
  },
  rewardTitle: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: '700',
  },
  rewardTitleWhite: {
    color: '#WHITE',
    fontSize: 16,
    fontWeight: '700',
  },
  rewardSubtitle: {
    color: '#B9C6E8',
    fontSize: 12,
  },
  rewardSubtitleLight: {
    color: '#E6D8F5',
    fontSize: 12,
  },
  rewardAmountMuted: {
    color: '#8DA6E6',
    fontWeight: '700',
  },
  rewardAmountPink: {
    color: '#FF7ACD',
    fontWeight: '800',
    fontSize: 16,
  },
  rewardAmountBlue: {
    color: '#67E0FF',
    fontWeight: '800',
  },
  nextCheckIn: {
    color: '#FFD966',
    alignSelf: 'center',
    marginTop: 8,
    marginBottom: 12,
  },
  checkinButton: {
    backgroundColor: '#F7C948',
    borderRadius: 28,
    paddingVertical: 14,
    alignItems: 'center',
    marginTop: 4,
  },
  checkinButtonText: {
    color: '#1B1B1B',
    fontSize: 16,
    fontWeight: '800',
  },
});
