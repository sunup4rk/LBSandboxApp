import React from 'react';
import { StyleSheet } from 'react-native';
import {
  SafeAreaView,
  useSafeAreaInsets,
} from 'react-native-safe-area-context';
import WebView from 'react-native-webview';

export const WebViewContainer = () => {
  const uri = 'http://58.148.100.28';
  const { bottom } = useSafeAreaInsets();

  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      <WebView source={{ uri }} />
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    width: '100%',
    flex: 1,
  },
});
