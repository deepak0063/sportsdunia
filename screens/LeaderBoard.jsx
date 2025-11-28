import { StatusBar } from 'expo-status-bar';
import React, { useMemo, useState } from 'react';
import {
  SafeAreaView,
  StyleSheet,
  Text,
  View,
  FlatList,
  TouchableOpacity,
} from 'react-native';

// Simple data imports
import players from '../assets/data/players.json';
import events from '../assets/data/events.json';

// 1. Clear score rules
const SCORE_RULES = {
  TAKE_WICKET: 20,
  '50_RUNS_MILESTONE': 15,
  HIT_SIX: 2,
  HIT_FOUR: 1,
};

// 2. Helper to build leaderboard
function buildLeaderboard() {
  /** @type {{[key: string]: number}} */
  const scoresByPlayer = {};

  // Go through every event and add points to that player
  events.forEach(({ playerId, action }) => {
    const points = SCORE_RULES[action] ?? 0;
    if (!scoresByPlayer[playerId]) {
      scoresByPlayer[playerId] = 0;
    }
    scoresByPlayer[playerId] += points;
  });

  // Create a list combining player info + score
  const leaderboard = players.map(player => ({
    id: player.id,
    name: player.name,
    score: scoresByPlayer[player.id] ?? 0,
  }));

  // Sort: highest score first, then name
  leaderboard.sort((a, b) => {
    if (b.score !== a.score) return b.score - a.score;
    return a.name.localeCompare(b.name);
  });

  return leaderboard;
}

export default function LeaderBoard() {
  const [showTopPerformers, setShowTopPerformers] = useState(false);

  // Calculate once from raw data
  const fullLeaderboard = useMemo(buildLeaderboard, []);

  // Apply “Top Performers” filter
  const visibleLeaderboard = useMemo(() => {
    if (!showTopPerformers) {
      return fullLeaderboard;
    }
    // Only players with score >= 20
    return fullLeaderboard.filter(player => player.score >= 20);
  }, [fullLeaderboard, showTopPerformers]);

  const renderPlayerRow = ({ item, index }) => {
    // Different styles for top 3 ranks
    let rankBadgeStyle = styles.rankBadgeDefault;
    let rankTextStyle = styles.rankText;
    if (index === 0) {
      rankBadgeStyle = styles.rankBadgeGold;
    } else if (index === 1) {
      rankBadgeStyle = styles.rankBadgeSilver;
    } else if (index === 2) {
      rankBadgeStyle = styles.rankBadgeBronze;
    }

    return (
      <View style={styles.card}>
        <View style={styles.cardAccent} />

        <View style={styles.cardContent}>
          <View style={styles.cardLeft}>
            <View style={[styles.rankBadgeBase, rankBadgeStyle]}>
              <Text style={rankTextStyle}>#{index + 1}</Text>
            </View>
            <View>
              <Text style={styles.playerName}>{item.name}</Text>
              <Text style={styles.playerLabel}>
                {index === 0
                  ? 'Top MVP'
                  : index < 3
                  ? 'Elite Performer'
                  : 'MVP Player'}
              </Text>
            </View>
          </View>

          <View style={styles.cardRight}>
            <Text style={styles.scoreValue}>{item.score}</Text>
            <Text style={styles.scoreLabel}>Points</Text>
          </View>
        </View>
      </View>
    );
  };

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar style="light" />

      {/* Header */}
      <View style={styles.header}>
        <View style={styles.headerTextBlock}>
          <Text style={styles.kicker}>SEASON STATS</Text>
          <Text style={styles.title}>Player MVP Leaderboard</Text>
          <Text style={styles.subtitle}>
            Points from wickets, milestones and boundaries.
          </Text>
        </View>

        <View style={styles.chip}>
          <Text style={styles.chipText}>{fullLeaderboard.length} Players</Text>
        </View>
      </View>

      {/* Toggle Pills */}
      <View style={styles.toggleRow}>
        <TouchableOpacity
          style={[
            styles.togglePill,
            !showTopPerformers && styles.togglePillActive,
          ]}
          onPress={() => setShowTopPerformers(false)}
        >
          <Text
            style={[
              styles.toggleText,
              !showTopPerformers && styles.toggleTextActive,
            ]}
          >
            All Players
          </Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={[
            styles.togglePill,
            showTopPerformers && styles.togglePillActive,
          ]}
          onPress={() => setShowTopPerformers(true)}
        >
          <Text
            style={[
              styles.toggleText,
              showTopPerformers && styles.toggleTextActive,
            ]}
          >
            Top Performers (20+)
          </Text>
        </TouchableOpacity>
      </View>

      <FlatList
        data={visibleLeaderboard}
        keyExtractor={item => String(item.id)}
        renderItem={renderPlayerRow}
        contentContainerStyle={styles.listContent}
        ListEmptyComponent={
          <Text style={styles.emptyText}>No players to display.</Text>
        }
        showsVerticalScrollIndicator={false}
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  // Layout / Theme
  container: {
    flex: 1,
    backgroundColor: '#020617', // deep navy
    paddingTop: 70,
    paddingHorizontal: 16,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: 18,
  },
  headerTextBlock: {
    flex: 1,
    paddingRight: 12,
  },
  kicker: {
    fontSize: 11,
    fontWeight: '600',
    letterSpacing: 1.4,
    color: '#a5b4fc', // soft indigo
    textTransform: 'uppercase',
    marginBottom: 4,
  },
  title: {
    fontSize: 26,
    fontWeight: '800',
    color: '#f9fafb',
    letterSpacing: 0.4,
  },
  subtitle: {
    marginTop: 6,
    fontSize: 13,
    color: '#9ca3af',
  },
  chip: {
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 999,
    backgroundColor: 'rgba(56,189,248,0.15)', // cyan tint
    borderWidth: 1,
    borderColor: '#38bdf8',
    alignSelf: 'flex-start',
  },
  chipText: {
    fontSize: 12,
    color: '#e0f2fe',
    fontWeight: '600',
  },

  // Toggle segmented control
  toggleRow: {
    flexDirection: 'row',
    padding: 4,
    borderRadius: 999,
    backgroundColor: '#020617',
    borderWidth: 1,
    borderColor: '#1e293b',
    marginBottom: 18,
  },
  togglePill: {
    flex: 1,
    paddingVertical: 8,
    borderRadius: 999,
    alignItems: 'center',
    justifyContent: 'center',
  },
  togglePillActive: {
    backgroundColor: '#4f46e5', // indigo
  },
  toggleText: {
    fontSize: 13,
    fontWeight: '600',
    color: '#9ca3af',
  },
  toggleTextActive: {
    color: '#eef2ff',
  },

  listContent: {
    paddingBottom: 24,
    paddingTop: 4,
  },

  // Card styles
  card: {
    borderRadius: 20,
    marginBottom: 14,
    overflow: 'hidden',
    backgroundColor: '#020617',
    borderWidth: 1,
    borderColor: '#1f2937',
    shadowColor: '#000',
    shadowOpacity: 0.5,
    shadowRadius: 12,
    shadowOffset: { width: 0, height: 6 },
    elevation: 6,
  },
//   cardAccent: {
//     height: 3,
//     backgroundColor: '#4f46e5', // primary accent line on top
//   },
  cardContent: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: 14,
    paddingHorizontal: 16,
    backgroundColor: 'rgba(15,23,42,0.96)',
  },
  cardLeft: {
    flexDirection: 'row',
    alignItems: 'center',
  },

  // Rank badges
  rankBadgeBase: {
    width: 44,
    height: 44,
    borderRadius: 999,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 12,
  },
  rankBadgeDefault: {
    backgroundColor: '#111827',
    borderWidth: 1,
    borderColor: '#374151',
  },
  rankBadgeGold: {
    backgroundColor: '#facc15',
  },
  rankBadgeSilver: {
    backgroundColor: '#e5e7eb',
  },
  rankBadgeBronze: {
    backgroundColor: '#fed7aa',
  },
  rankText: {
    fontSize: 14,
    fontWeight: '800',
    color: '#111827',
  },

  playerName: {
    fontSize: 16,
    fontWeight: '700',
    color: '#e5e7eb',
  },
  playerLabel: {
    marginTop: 3,
    fontSize: 12,
    color: '#9ca3af',
  },

  cardRight: {
    alignItems: 'flex-end',
  },
  scoreValue: {
    fontSize: 20,
    fontWeight: '800',
    color: '#38bdf8', // cyan for points
  },
  scoreLabel: {
    fontSize: 11,
    color: '#6b7280',
    marginTop: 2,
  },

  emptyText: {
    marginTop: 32,
    textAlign: 'center',
    color: '#9ca3af',
  },
});
