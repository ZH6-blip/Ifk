import React from "react";
import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";
import { WorkerDashboardScreen } from "../screens/WorkerDashboardScreen";
import { EmployerDashboardScreen } from "../screens/EmployerDashboardScreen";
import { ComplaintsScreen } from "../screens/ComplaintsScreen";
import { AdminAnalyticsScreen } from "../screens/AdminAnalyticsScreen";

const Tab = createBottomTabNavigator();

export const RoleHomeTabs = () => {
  return (
    <Tab.Navigator screenOptions={{ headerTitleAlign: "center" }}>
      <Tab.Screen name="Work 🔨" component={WorkerDashboardScreen} />
      <Tab.Screen name="Hire 👷" component={EmployerDashboardScreen} />
      <Tab.Screen name="Help ⚖️" component={ComplaintsScreen} />
      <Tab.Screen name="Admin 📊" component={AdminAnalyticsScreen} />
    </Tab.Navigator>
  );
};
