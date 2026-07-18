import { Account, Avatars, Client } from "react-native-appwrite";

const client = new Client();

client
  .setEndpoint(process.env.EXPO_PUBLIC_APPWRITE_PUBLIC_ENDPOINT) // Menggunakan URL SGP Cloud
  .setProject(process.env.EXPO_PUBLIC_APPWRITE_PROJECT_ID); // Menggunakan Project ID kamu

export const account = new Account(client);
export const avatars = new Avatars(client);
