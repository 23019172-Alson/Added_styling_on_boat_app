  
import { StatusBar } from 'expo-status-bar';
import { StyleSheet, Text, View, Image,  } from 'react-native';
import { MaterialCommunityIcons } from "@expo/vector-icons";

 
 
 const Boat = ({ name, description, picture }) => {
  return (
    <View style={styles.card}>
      <View style={styles.header}>
        <MaterialCommunityIcons name="sail-boat" size={20} color="#000000ff" />
        <Text style={styles.headerText}>  {name}  </Text>
      </View>

      <Text style={[styles.descriptionBox,styles.description] }>  {description}  </Text>
      <Image source={picture} style={styles.image} />

      <StatusBar translucent={false} />
    </View>
  );
};


const styles = StyleSheet.create({

  card: {
    borderWidth: 1,
    borderColor: 'white',
    margin: 15,
    backgroundColor: '#F5F5F5',
  },

  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#D9D9D9',
  },

  headerText: {
    color: 'black',
    fontWeight: 'bold',
    fontSize: 14,
    textAlign: 'center',
    
  
  },

  descriptionBox: {
    backgroundColor: '#333333'
    
  },

  description: {
    textAlign: 'center',
    fontSize: 13,
    color: '#FFFFFF',
  },

  image: {
    width: '100%',
    height: 220,
  
  },
});
 export default Boat;

 


        
        
