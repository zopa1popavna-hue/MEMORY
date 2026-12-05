import React, { useState } from "react";
import {
  SafeAreaView, View, Text, TouchableOpacity, TextInput,
  StatusBar, ScrollView, StyleSheet
} from "react-native";

const COLORS = {
  bg: "#101114", panel: "#191B20", panel2: "#22252C",
  text: "#F4F4F5", muted: "#9296A1", accent: "#A78BFA",
  line: "#292C33", green: "#78D6A5"
};

const initialChats = [
  { id: "1", name: "Твои будущие чаты", preview: "Здесь появятся настоящие сообщения", time: "VYBE", unread: 0 },
];

function TabButton({ icon, label, active, onPress }) {
  return (
    <TouchableOpacity style={styles.tab} onPress={onPress} activeOpacity={0.75}>
      <Text style={[styles.tabIcon, active && styles.activeText]}>{icon}</Text>
      <Text style={[styles.tabLabel, active && styles.activeText]}>{label}</Text>
    </TouchableOpacity>
  );
}

export default function App() {
  const [tab, setTab] = useState("Чаты");
  const [search, setSearch] = useState("");

  const tabs = [
    { label: "Чаты", icon: "◉" },
    { label: "Звонки", icon: "⌕" },
    { label: "Друзья", icon: "♧" },
    { label: "Профиль", icon: "◌" },
  ];

  return (
    <SafeAreaView style={styles.safe}>
      <StatusBar barStyle="light-content" backgroundColor={COLORS.bg} />
      <View style={styles.screen}>
        <View style={styles.header}>
          <View>
            <Text style={styles.brand}>VYBE<Text style={styles.dot}>.</Text></Text>
            <Text style={styles.subtitle}>ТВОЁ ПРОСТРАНСТВО ДЛЯ ОБЩЕНИЯ</Text>
          </View>
          <View style={styles.avatar}><Text style={styles.avatarText}>V</Text></View>
        </View>

        <View style={styles.headingRow}>
          <Text style={styles.heading}>{tab}</Text>
          <View style={styles.onlinePill}>
            <View style={styles.onlineDot} />
            <Text style={styles.onlineText}>BETA</Text>
          </View>
        </View>

        {tab === "Чаты" && (
          <>
            <TextInput
              value={search}
              onChangeText={setSearch}
              placeholder="Поиск чатов"
              placeholderTextColor={COLORS.muted}
              style={styles.search}
            />
            <ScrollView contentContainerStyle={styles.content}>
              <View style={styles.emptyCard}>
                <View style={styles.bigIcon}><Text style={styles.bigIconText}>✉</Text></View>
                <Text style={styles.emptyTitle}>Тут начнётся общение</Text>
                <Text style={styles.emptyText}>
                  Когда подключим сервер, здесь появятся реальные переписки между твоим Android и iPhone друга.
                </Text>
                <Text style={styles.note}>Сейчас это стартовый интерфейс, сообщения ещё не отправляются.</Text>
              </View>
              <Text style={styles.sectionLabel}>БЫСТРЫЙ СТАРТ</Text>
              {initialChats.map(item => (
                <View key={item.id} style={styles.chatRow}>
                  <View style={styles.chatAvatar}><Text style={styles.chatAvatarText}>V</Text></View>
                  <View style={{ flex: 1 }}>
                    <Text style={styles.chatName}>{item.name}</Text>
                    <Text style={styles.chatPreview}>{item.preview}</Text>
                  </View>
                  <Text style={styles.chatTime}>{item.time}</Text>
                </View>
              ))}
            </ScrollView>
          </>
        )}

        {tab === "Звонки" && (
          <View style={styles.centerState}>
            <View style={styles.bigIcon}><Text style={styles.bigIconText}>⌕</Text></View>
            <Text style={styles.emptyTitle}>Голос без лишнего</Text>
            <Text style={styles.emptyText}>Здесь появятся входящие, исходящие и пропущенные вызовы. Видеозвонков в VYBE не будет.</Text>
            <View style={styles.infoBox}>
              <Text style={styles.infoTitle}>Приоритет разработки</Text>
              <Text style={styles.infoText}>Низкая задержка · Чистый звук · Устойчивое соединение между Чехией и Россией</Text>
            </View>
          </View>
        )}

        {tab === "Друзья" && (
          <View style={styles.centerState}>
            <View style={styles.bigIcon}><Text style={styles.bigIconText}>♧</Text></View>
            <Text style={styles.emptyTitle}>Твои люди</Text>
            <Text style={styles.emptyText}>Добавление по имени пользователя и приглашения появятся после подключения аккаунтов.</Text>
          </View>
        )}

        {tab === "Профиль" && (
          <View style={styles.centerState}>
            <View style={[styles.avatar, styles.profileAvatar]}><Text style={styles.avatarText}>?</Text></View>
            <Text style={styles.emptyTitle}>Твой профиль</Text>
            <Text style={styles.emptyText}>Здесь будут никнейм, аватар, статус и настройки приватности.</Text>
            <View style={styles.infoBox}>
              <Text style={styles.infoTitle}>VYBE 0.1 · Концепт</Text>
              <Text style={styles.infoText}>Это первая оболочка приложения. Регистрация, сообщения и звонки будут подключаться отдельными этапами.</Text>
            </View>
          </View>
        )}

        <View style={styles.bottomBar}>
          {tabs.map(item => (
            <TabButton
              key={item.label}
              icon={item.icon}
              label={item.label}
              active={tab === item.label}
              onPress={() => setTab(item.label)}
            />
          ))}
        </View>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: COLORS.bg },
  screen: { flex: 1, backgroundColor: COLORS.bg, paddingHorizontal: 22 },
  header: { paddingTop: 16, paddingBottom: 26, flexDirection: "row", alignItems: "center", justifyContent: "space-between" },
  brand: { color: COLORS.text, fontSize: 29, fontWeight: "900", letterSpacing: 2 },
  dot: { color: COLORS.accent },
  subtitle: { color: COLORS.muted, fontSize: 8, letterSpacing: 1.7, marginTop: 3 },
  avatar: { width: 42, height: 42, borderRadius: 15, backgroundColor: COLORS.panel2, borderWidth: 1, borderColor: COLORS.line, alignItems: "center", justifyContent: "center" },
  avatarText: { color: COLORS.accent, fontSize: 18, fontWeight: "800" },
  headingRow: { flexDirection: "row", alignItems: "center", justifyContent: "space-between", marginBottom: 16 },
  heading: { color: COLORS.text, fontSize: 27, fontWeight: "800" },
  onlinePill: { flexDirection: "row", alignItems: "center", backgroundColor: "#202A27", paddingHorizontal: 10, paddingVertical: 6, borderRadius: 20 },
  onlineDot: { width: 6, height: 6, borderRadius: 3, backgroundColor: COLORS.green, marginRight: 6 },
  onlineText: { color: COLORS.green, fontSize: 9, fontWeight: "800", letterSpacing: 1 },
  search: { backgroundColor: COLORS.panel, borderRadius: 14, paddingHorizontal: 16, paddingVertical: 13, color: COLORS.text, fontSize: 14, marginBottom: 18, borderWidth: 1, borderColor: COLORS.line },
  content: { paddingBottom: 20 },
  emptyCard: { backgroundColor: COLORS.panel, borderRadius: 22, borderWidth: 1, borderColor: COLORS.line, padding: 22, alignItems: "center", marginBottom: 25 },
  bigIcon: { width: 64, height: 64, borderRadius: 22, backgroundColor: COLORS.panel2, alignItems: "center", justifyContent: "center", marginBottom: 17 },
  bigIconText: { color: COLORS.accent, fontSize: 29, fontWeight: "500" },
  emptyTitle: { color: COLORS.text, fontSize: 18, fontWeight: "800", textAlign: "center", marginBottom: 8 },
  emptyText: { color: COLORS.muted, fontSize: 13, lineHeight: 20, textAlign: "center", maxWidth: 290 },
  note: { color: "#D1B36C", fontSize: 11, lineHeight: 16, textAlign: "center", marginTop: 15 },
  sectionLabel: { color: COLORS.muted, fontSize: 10, fontWeight: "800", letterSpacing: 1.5, marginBottom: 12 },
  chatRow: { flexDirection: "row", alignItems: "center", backgroundColor: COLORS.panel, padding: 13, borderRadius: 17, borderWidth: 1, borderColor: COLORS.line },
  chatAvatar: { width: 44, height: 44, borderRadius: 15, backgroundColor: "#29233A", alignItems: "center", justifyContent: "center", marginRight: 12 },
  chatAvatarText: { color: COLORS.accent, fontSize: 18, fontWeight: "900" },
  chatName: { color: COLORS.text, fontSize: 13, fontWeight: "700", marginBottom: 4 },
  chatPreview: { color: COLORS.muted, fontSize: 11 },
  chatTime: { color: COLORS.accent, fontSize: 10, fontWeight: "800" },
  centerState: { flex: 1, alignItems: "center", justifyContent: "center", paddingBottom: 50 },
  infoBox: { width: "100%", backgroundColor: COLORS.panel, borderColor: COLORS.line, borderWidth: 1, borderRadius: 17, padding: 16, marginTop: 22 },
  infoTitle: { color: COLORS.text, fontSize: 13, fontWeight: "800", marginBottom: 7 },
  infoText: { color: COLORS.muted, fontSize: 12, lineHeight: 19 },
  profileAvatar: { width: 82, height: 82, borderRadius: 28, marginBottom: 20 },
  bottomBar: { flexDirection: "row", borderTopWidth: 1, borderTopColor: COLORS.line, paddingTop: 10, paddingBottom: 8, marginHorizontal: -8 },
  tab: { flex: 1, alignItems: "center", justifyContent: "center", paddingVertical: 5 },
  tabIcon: { color: COLORS.muted, fontSize: 20, marginBottom: 4 },
  tabLabel: { color: COLORS.muted, fontSize: 10, fontWeight: "600" },
  activeText: { color: COLORS.accent },
});
