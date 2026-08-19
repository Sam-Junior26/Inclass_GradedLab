import {useState} from "react";
import { View, Text, FlatList, Image, Pressable, StyleSheet} from "react-native";

export default function CartScreen({ navigation, cart, setCart }) {
  const removeFromCart = (indexToRemove) => {
    const newCart = cart.filter(
      (_, index) => index !== indexToRemove
    );

    setCart(newCart);
  };

  const total = cart.reduce(
    (sum, item) => sum + item.price,
    0
  );

  if (cart.length === 0) {
    return (
      <View style={styles.emptyContainer}>
        <Text style={styles.emptyTitle}>
          Your Cart is Empty
        </Text>

        <Text style={styles.emptyText}>
          Add some food from the menu!
        </Text>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Your Cart</Text>

      <FlatList
        data={cart}
        keyExtractor={(item, index) =>
          `${item.id}-${index}`
        }
        renderItem={({ item, index }) => (
          <View style={styles.cartItem}>
            <Image
              source={{ uri: item.image }}
              style={styles.image}
            />

            <View style={styles.info}>
              <Text style={styles.foodName}>
                {item.name}
              </Text>

              <Text style={styles.price}>
                R{item.price.toFixed(2)}
              </Text>
            </View>

            <Pressable
              style={styles.removeButton}
              onPress={() => removeFromCart(index)}
            >
              <Text style={styles.removeText}>
                Remove
              </Text>
            </Pressable>
          </View>
        )}
      />


      <View style={styles.totalContainer}>
        <Text style={styles.totalText}>
          Total:
        </Text>

        <Text style={styles.totalPrice}>
          R{total.toFixed(2)}
        </Text>
      </View>
      <Pressable
        style={styles.checkoutButton}
        onPress={() => navigation.navigate("User Details")}
      >
        <Text style={styles.checkoutText}>
          Proceed to Checkout
        </Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 15,
    backgroundColor: "#f5f5f5",
  },

  title: {
    fontSize: 28,
    fontWeight: "bold",
    marginBottom: 15,
  },

  cartItem: {
    backgroundColor: "white",
    padding: 10,
    marginBottom: 10,
    borderRadius: 10,
    flexDirection: "row",
    alignItems: "center",
  },

  image: {
    width: 70,
    height: 70,
    borderRadius: 8,
  },

  info: {
    flex: 1,
    marginLeft: 10,
  },

  foodName: {
    fontSize: 18,
    fontWeight: "bold",
  },

  price: {
    fontSize: 16,
    color: "#555",
    marginTop: 5,
  },

  removeButton: {
    backgroundColor: "#dc3545",
    padding: 8,
    borderRadius: 7,
  },

  removeText: {
    color: "white",
    fontWeight: "bold",
  },

  totalContainer: {
    backgroundColor: "white",
    padding: 20,
    marginTop: 10,
    borderRadius: 10,
    flexDirection: "row",
    justifyContent: "space-between",
  },

  totalText: {
    fontSize: 22,
    fontWeight: "bold",
  },

  totalPrice: {
    fontSize: 22,
    fontWeight: "bold",
    color: "#28a745",
  },

  checkoutButton: {
    backgroundColor: "#2196F3",
    padding: 15,
    borderRadius: 8,
    alignItems: "center",
    marginTop: 15,
  },

  checkoutText: {
    color: "white",
    fontSize: 17,
    fontWeight: "bold",
  },

  emptyContainer: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },

  emptyTitle: {
    fontSize: 25,
    fontWeight: "bold",
  },

  emptyText: {
    fontSize: 16,
    color: "#666",
    marginTop: 10,
  },
});