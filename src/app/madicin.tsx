import React, { useState } from "react";
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  ScrollView,
  StyleSheet,
  SafeAreaView,
} from "react-native";
import { Ionicons, MaterialCommunityIcons } from "@expo/vector-icons";
import { Stack, useRouter } from "expo-router";

const medicines = [
  {
    name: "Paracetamol 500mg",
    dose: "1 tablet  •  Twice daily",
    next: "Next: 8:00 PM",
    stock: "12 of 20 left",
    color: "#1265D9",
    bg: "#DCEAFF",
    progress: 32,
    status: "Taken",
    statusBg: "#DDF7E9",
    statusColor: "#28A875",
    filter: "All",
  },
  {
    name: "Amoxicillin 250mg",
    dose: "1 capsule  •  Three times daily",
    next: "Next: 9:30 PM",
    stock: "8 of 21 left",
    color: "#EF9636",
    bg: "#FFF0DC",
    progress: 43,
    status: "Upcoming",
    statusBg: "#FFF0DF",
    statusColor: "#D68B29",
    filter: "All",
  },
  {
    name: "Cetirizine 10mg",
    dose: "1 tablet  •  Once daily",
    next: "Next: Tomorrow 9:00 AM",
    stock: "18 of 30 left",
    color: "#28B987",
    bg: "#D8F7EB",
    progress: 53,
    status: "Daily",
    statusBg: "#E2F0FF",
    statusColor: "#1766C9",
    filter: "Morning",
  },
  {
    name: "Vitamin D3 60000 IU",
    dose: "1 capsule  •  Once weekly",
    next: "Next: Sunday 10:00 AM",
    stock: "3 of 4 left",
    color: "#8850D9",
    bg: "#EEE1FF",
    progress: 43,
    status: "Low stock",
    statusBg: "#FFE6E6",
    statusColor: "#C84444",
    filter: "All",
  },
];

const filters = [
  { name: "All", icon: "medical" },
  { name: "Morning", icon: "sunny-outline" },
  { name: "Afternoon", icon: "partly-sunny-outline" },
  { name: "Evening", icon: "moon-outline" },
  { name: "Night", icon: "moon" },
];

export default function Medicines() {
  const router = useRouter();

  const [selected, setSelected] = useState("All");
  const [search, setSearch] = useState("");

  const filtered = medicines.filter(
    (item) =>
      (selected === "All" || item.filter === selected) &&
      item.name.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <SafeAreaView style={styles.safe}>
      <Stack.Screen options={{ headerShown: false }} />

      <View style={styles.container}>
        <ScrollView
          showsVerticalScrollIndicator={false}
          contentContainerStyle={styles.scrollContent}
        >
          {/* Header */}
          <View style={styles.header}>
            <View style={styles.logoRow}>
              <View style={styles.logo}>
                <Ionicons name="medkit" size={30} color="white" />
              </View>

              <Text style={styles.logoText}>
                Medi<Text style={styles.logoBlue}>Plan</Text>
              </Text>
            </View>

            <TouchableOpacity style={styles.notification}>
              <Ionicons
                name="notifications-outline"
                size={27}
                color="#102B4C"
              />
              <View style={styles.notificationDot} />
            </TouchableOpacity>
          </View>

          {/* Title */}
          <View style={styles.heading}>
            <Text style={styles.title}>My Medicines</Text>
            <Text style={styles.subtitle}>
              4 medicines • 2 taken today
            </Text>
          </View>

          {/* Search */}
          <View style={styles.searchBox}>
            <Ionicons name="search" size={27} color="#718096" />

            <TextInput
              placeholder="Search medicines..."
              placeholderTextColor="#8490A1"
              value={search}
              onChangeText={setSearch}
              style={styles.searchInput}
            />

            <TouchableOpacity style={styles.filterButton}>
              <Ionicons
                name="options-outline"
                size={28}
                color="#1260CE"
              />
            </TouchableOpacity>
          </View>

          {/* Filters */}
          <ScrollView
            horizontal
            showsHorizontalScrollIndicator={false}
            style={styles.filters}
          >
            {filters.map((item) => (
              <TouchableOpacity
                key={item.name}
                onPress={() => setSelected(item.name)}
                style={[
                  styles.filterChip,
                  selected === item.name && styles.activeChip,
                ]}
              >
                <Ionicons
                  name={item.icon as any}
                  size={20}
                  color={selected === item.name ? "white" : "#26364D"}
                />

                <Text
                  style={[
                    styles.filterText,
                    selected === item.name && styles.activeFilterText,
                  ]}
                >
                  {item.name}
                </Text>
              </TouchableOpacity>
            ))}
          </ScrollView>

          {/* Medicine Cards */}
          <View style={styles.cards}>
            {filtered.length > 0 ? (
              filtered.map((item) => (
                <View style={styles.card} key={item.name}>
                  <View
                    style={[
                      styles.medicineIcon,
                      { backgroundColor: item.bg },
                    ]}
                  >
                    <MaterialCommunityIcons
                      name="pill"
                      size={39}
                      color={item.color}
                    />
                  </View>

                  <View style={styles.cardContent}>
                    <View style={styles.cardHeader}>
                      <Text
                        style={styles.medicineName}
                        numberOfLines={1}
                      >
                        {item.name}
                      </Text>

                      <TouchableOpacity>
                        <Ionicons
                          name="ellipsis-vertical"
                          size={20}
                          color="#718096"
                        />
                      </TouchableOpacity>
                    </View>

                    <Text style={styles.dose}>
                      {item.dose}
                    </Text>

                    <View style={styles.nextRow}>
                      <Ionicons
                        name="time-outline"
                        size={20}
                        color={item.color}
                      />

                      <Text
                        style={[
                          styles.nextText,
                          { color: item.color },
                        ]}
                      >
                        {item.next}
                      </Text>
                    </View>

                    <View style={styles.cardBottom}>
                      <View style={styles.stockSection}>
                        <View style={styles.progressBg}>
                          <View
                            style={[
                              styles.progressFill,
                              {
                                width: `${item.progress}%`,
                                backgroundColor: item.color,
                              },
                            ]}
                          />
                        </View>

                        <Text style={styles.stockText}>
                          {item.stock}
                        </Text>
                      </View>

                      <View
                        style={[
                          styles.status,
                          { backgroundColor: item.statusBg },
                        ]}
                      >
                        {item.status === "Taken" && (
                          <Ionicons
                            name="checkmark"
                            size={17}
                            color={item.statusColor}
                          />
                        )}

                        {item.status === "Upcoming" && (
                          <Ionicons
                            name="time-outline"
                            size={17}
                            color={item.statusColor}
                          />
                        )}

                        {item.status === "Low stock" && (
                          <Ionicons
                            name="alert"
                            size={17}
                            color={item.statusColor}
                          />
                        )}

                        <Text
                          style={[
                            styles.statusText,
                            { color: item.statusColor },
                          ]}
                        >
                          {item.status}
                        </Text>
                      </View>
                    </View>
                  </View>
                </View>
              ))
            ) : (
              <Text style={styles.emptyText}>
                No medicines found.
              </Text>
            )}
          </View>

          {/* View All */}
          <TouchableOpacity
            style={styles.viewAll}
            onPress={() => router.push("/AllMedicines" as any)}
          >
            <Text style={styles.viewAllText}>
              View all medicines
            </Text>
            <Ionicons
              name="arrow-forward"
              size={21}
              color="#1766C9"
            />
          </TouchableOpacity>
        </ScrollView>

        {/* Bottom Navigation */}
        <View style={styles.bottomNav}>
          <TouchableOpacity
            style={styles.navItem}
            onPress={() => router.push("/Home" as any)}
          >
            <Ionicons
              name="home-outline"
              size={29}
              color="#788496"
            />
            <Text style={styles.navText}>Home</Text>
          </TouchableOpacity>

          <TouchableOpacity style={styles.navItem}>
            <Ionicons
              name="medical"
              size={30}
              color="#1766D9"
            />
            <Text style={styles.activeNavText}>
              Medicines
            </Text>
            <View style={styles.navDot} />
          </TouchableOpacity>

          <View style={{ width: 65 }} />

          <TouchableOpacity
            style={styles.navItem}
            onPress={() => router.push("/Schedule" as any)}
          >
            <Ionicons
              name="calendar-outline"
              size={29}
              color="#788496"
            />
            <Text style={styles.navText}>Schedule</Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.navItem}
            onPress={() => router.push("/Profile" as any)}
          >
            <Ionicons
              name="person-circle-outline"
              size={32}
              color="#788496"
            />
            <Text style={styles.navText}>Profile</Text>
          </TouchableOpacity>
        </View>

        {/* Plus Button */}
        <TouchableOpacity
          style={styles.plusButton}
          onPress={() => router.push("/AddMedicine" as any)}
        >
          <Ionicons name="add" size={40} color="white" />
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: {
    flex: 1,
    backgroundColor: "#F5F7FF",
  },

  container: {
    flex: 1,
    backgroundColor: "#F5F7FF",
  },

  scrollContent: {
    paddingBottom: 125,
  },

  header: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingHorizontal: 27,
    paddingTop: 16,
    marginBottom: 28,
  },

  logoRow: {
    flexDirection: "row",
    alignItems: "center",
  },

  logo: {
    width: 49,
    height: 49,
    borderRadius: 11,
    backgroundColor: "#1265D9",
    justifyContent: "center",
    alignItems: "center",
    marginRight: 12,
  },

  logoText: {
    fontSize: 31,
    fontWeight: "800",
    color: "#102B4C",
  },

  logoBlue: {
    color: "#1766DB",
  },

  notification: {
    width: 58,
    height: 58,
    borderRadius: 30,
    backgroundColor: "#FFFFFF",
    alignItems: "center",
    justifyContent: "center",
    elevation: 3,
  },

  notificationDot: {
    position: "absolute",
    top: 12,
    right: 14,
    width: 9,
    height: 9,
    borderRadius: 5,
    backgroundColor: "#E84141",
  },

  heading: {
    paddingHorizontal: 27,
    marginBottom: 28,
  },

  title: {
    fontSize: 34,
    fontWeight: "800",
    color: "#102B4C",
  },

  subtitle: {
    fontSize: 17,
    color: "#6D7888",
    marginTop: 10,
  },

  searchBox: {
    height: 65,
    marginHorizontal: 27,
    backgroundColor: "#FFFFFF",
    borderRadius: 22,
    flexDirection: "row",
    alignItems: "center",
    paddingLeft: 19,
    paddingRight: 5,
    elevation: 2,
    marginBottom: 28,
  },

  searchInput: {
    flex: 1,
    fontSize: 17,
    marginLeft: 12,
    color: "#26364D",
  },

  filterButton: {
    width: 64,
    height: 59,
    backgroundColor: "#DCEBFF",
    borderRadius: 17,
    justifyContent: "center",
    alignItems: "center",
  },

  filters: {
    paddingLeft: 27,
    marginBottom: 31,
  },

  filterChip: {
    height: 44,
    paddingHorizontal: 14,
    borderRadius: 17,
    borderWidth: 1,
    borderColor: "#D6DCE5",
    backgroundColor: "#FFFFFF",
    flexDirection: "row",
    alignItems: "center",
    gap: 7,
    marginRight: 10,
  },

  activeChip: {
    backgroundColor: "#0962DB",
    borderColor: "#0962DB",
  },

  filterText: {
    fontSize: 15,
    color: "#26364D",
  },

  activeFilterText: {
    color: "#FFFFFF",
  },

  cards: {
    paddingHorizontal: 26,
    gap: 17,
  },

  card: {
    width: "100%",
    minHeight: 177,
    backgroundColor: "#FFFFFF",
    borderRadius: 23,
    flexDirection: "row",
    padding: 17,
    elevation: 3,
  },

  medicineIcon: {
    width: 79,
    height: 79,
    borderRadius: 19,
    alignItems: "center",
    justifyContent: "center",
    marginRight: 16,
    marginTop: 2,
  },

  cardContent: {
    flex: 1,
    justifyContent: "center",
    minWidth: 0,
  },

  cardHeader: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },

  medicineName: {
    flex: 1,
    fontSize: 19,
    fontWeight: "700",
    color: "#102B4C",
  },

  dose: {
    fontSize: 14,
    color: "#667184",
    marginTop: 7,
  },

  nextRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 5,
    marginTop: 7,
  },

  nextText: {
    fontSize: 14,
  },

  cardBottom: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    gap: 7,
    marginTop: 9,
  },

  stockSection: {
    flex: 1,
    minWidth: 0,
  },

  progressBg: {
    height: 8,
    borderRadius: 10,
    backgroundColor: "#E5E7EB",
    overflow: "hidden",
  },

  progressFill: {
    height: 8,
    borderRadius: 10,
  },

  stockText: {
    fontSize: 13,
    color: "#667184",
    marginTop: 6,
  },

  status: {
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 8,
    paddingVertical: 7,
    borderRadius: 10,
    gap: 3,
  },

  statusText: {
    fontSize: 13,
    fontWeight: "500",
  },

  emptyText: {
    textAlign: "center",
    color: "#667184",
    fontSize: 16,
    padding: 25,
  },

  viewAll: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    marginTop: 27,
    gap: 8,
  },

  viewAllText: {
    color: "#1766C9",
    fontSize: 17,
    fontWeight: "700",
  },

  bottomNav: {
    position: "absolute",
    bottom: 0,
    left: 14,
    right: 14,
    height: 94,
    backgroundColor: "#FFFFFF",
    borderRadius: 28,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-around",
    paddingHorizontal: 5,
    elevation: 12,
  },

  navItem: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    gap: 4,
  },

  navText: {
    fontSize: 14,
    color: "#606C7D",
  },

  activeNavText: {
    fontSize: 14,
    fontWeight: "700",
    color: "#1766D9",
  },

  navDot: {
    width: 8,
    height: 8,
    borderRadius: 5,
    backgroundColor: "#1766D9",
    marginTop: 1,
  },

  plusButton: {
    position: "absolute",
    bottom: 53,
    alignSelf: "center",
    width: 84,
    height: 84,
    borderRadius: 45,
    backgroundColor: "#0863E8",
    justifyContent: "center",
    alignItems: "center",
    elevation: 12,
    borderWidth: 5,
    borderColor: "#EAF1FF",
  },
});
