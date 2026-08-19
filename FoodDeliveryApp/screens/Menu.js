import { useState } from "react";
import { View, Text, FlatList, Image, Pressable, StyleSheet} from "react-native";

export default function MenuScreen({ navigation, cart, setCart }) {
  const [foodItems, setFoodItems] = useState([
    {
    id: "1",
    name: "Cheese Burger",
    price: 65,
    image:
      "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=500",
  },
  {
    id: "2",
    name: "Pizza",
    price: 85,
    image:
      "https://images.unsplash.com/photo-1574071318508-1cdbab80d002?w=500",
  },
  {
    id: "3",
    name: "Fried Chicken",
    price: 70,
    image:
      "https://images.unsplash.com/photo-1626082927389-6cd097cdc6ec?w=500",
  },
  {
    id: "4",
    name: "French Fries",
    price: 35,
    image:
      "https://images.unsplash.com/photo-1573080496219-bb080dd4f877?w=500",
  },
  ])

  const addToCart = (item) => {
    setCart([...cart, item]);
  };

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>Food Menu</Text>

        <Pressable
          style={styles.cartButton}
          onPress={() => navigation.navigate("Cart")}
        >
          <Text style={styles.cartText}>
            Cart ({cart.length})
          </Text>
        </Pressable>
      </View>

      <FlatList
        data={foodItems}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <View style={styles.card}>
            <Image
              source={{ uri: item.image }}
              style={styles.image}
            />

            <Text style={styles.foodName}>
              {item.name}
            </Text>

            <Text style={styles.price}>
              R{item.price.toFixed(2)}
            </Text>

            <Pressable
              style={styles.addButton}
              onPress={() => addToCart(item)}
            >
              <Text style={styles.buttonText}>
                Add to Cart
              </Text>
            </Pressable>
          </View>
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 15,
    backgroundColor: "#f5f5f5",
  },

  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 15,
  },

  title: {
    fontSize: 28,
    fontWeight: "bold",
  },

  cartButton: {
    backgroundColor: "#2196F3",
    padding: 10,
    borderRadius: 8,
  },

  cartText: {
    color: "white",
    fontWeight: "bold",
  },

  card: {
    backgroundColor: "white",
    padding: 15,
    marginBottom: 15,
    borderRadius: 12,
    elevation: 3,
  },

  image: {
    width: "100%",
    height: 180,
    borderRadius: 10,
  },

  foodName: {
    fontSize: 21,
    fontWeight: "bold",
    marginTop: 10,
  },

  price: {
    fontSize: 18,
    color: "#555",
    marginVertical: 5,
  },

  addButton: {
    backgroundColor: "#28a745",
    padding: 12,
    borderRadius: 8,
    alignItems: "center",
  },

  buttonText: {
    color: "white",
    fontWeight: "bold",
  },
});