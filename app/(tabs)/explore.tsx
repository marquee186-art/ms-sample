import { StyleSheet, View } from 'react-native';
import WebView from 'react-native-webview';


export default function TabTwoScreen() {
  return (
       <View style={{backgroundColor: 'pink', flex: 1}}>
        <WebView
            source={{ uri: "https://www.apple.com" }}
             style={{ flex: 1 }}
        />
       </View>
    
  );
}

const styles = StyleSheet.create({
  headerImage: {
    color: '#808080',
    bottom: -90,
    left: -35,
    position: 'absolute',
  },
  titleContainer: {
    flexDirection: 'row',
    gap: 8,
  },
});
