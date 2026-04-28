import React, { useEffect, useState } from 'react';
import {
  View,
  Text,
  FlatList,
  Image,
  TouchableOpacity,
  ActivityIndicator,
  StyleSheet,
  Button,
} from 'react-native';

export default function App() {
  const [users, setUsers] = useState([]);
  const [selectedUser, setSelectedUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [postMessage, setPostMessage] = useState('');

  const fetchUsers = async () => {
    setLoading(true);
    setError('');

    try {
      const response = await fetch('https://randomuser.me/api/?results=20');

      if (!response.ok) {
        throw new Error('Failed to fetch users');
      }

      const data = await response.json();
      setUsers(data.results);
    } catch (e) {
      setError('Could not load users. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const testPostRequest = async () => {
    try {
      const response = await fetch('https://jsonplaceholder.typicode.com/posts', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          username: 'student',
          password: 'password123',
        }),
      });

      if (!response.ok) {
        throw new Error('POST request failed');
      }

      await response.json();
      setPostMessage('POST request successful!');
    } catch (e) {
      setPostMessage('POST request failed.');
    }
  };

  useEffect(() => {
    fetchUsers();
  }, []);

  if (selectedUser) {
    return (
      <View style={styles.detailContainer}>
        <Image source={{ uri: selectedUser.picture.large }} style={styles.largeImage} />

        <Text style={styles.detailName}>
          {selectedUser.name.first} {selectedUser.name.last}
        </Text>

        <Text style={styles.info}>Email: {selectedUser.email}</Text>
        <Text style={styles.info}>Phone: {selectedUser.phone}</Text>
        <Text style={styles.info}>Country: {selectedUser.location.country}</Text>
        <Text style={styles.info}>City: {selectedUser.location.city}</Text>

        <Button title="Back to List" onPress={() => setSelectedUser(null)} />
      </View>
    );
  }

  if (loading) {
    return (
      <View style={styles.center}>
        <ActivityIndicator size="large" />
        <Text>Loading users...</Text>
      </View>
    );
  }

  if (error) {
    return (
      <View style={styles.center}>
        <Text style={styles.error}>{error}</Text>
        <Button title="Try Again" onPress={fetchUsers} />
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Random User App</Text>

      <Button title="Test POST Request" onPress={testPostRequest} />

      {postMessage ? <Text style={styles.message}>{postMessage}</Text> : null}

      <FlatList
        data={users}
        keyExtractor={(item) => item.login.uuid}
        renderItem={({ item }) => (
          <TouchableOpacity style={styles.card} onPress={() => setSelectedUser(item)}>
            <Image source={{ uri: item.picture.thumbnail }} style={styles.image} />
            <View>
              <Text style={styles.name}>
                {item.name.first} {item.name.last}
              </Text>
              <Text>{item.email}</Text>
            </View>
          </TouchableOpacity>
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 15,
    paddingTop: 50,
    backgroundColor: '#fff',
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    textAlign: 'center',
    marginBottom: 15,
  },
  center: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  card: {
    flexDirection: 'row',
    padding: 12,
    marginBottom: 10,
    backgroundColor: '#f2f2f2',
    borderRadius: 10,
    alignItems: 'center',
  },
  image: {
    width: 55,
    height: 55,
    borderRadius: 30,
    marginRight: 12,
  },
  name: {
    fontSize: 17,
    fontWeight: 'bold',
  },
  error: {
    color: 'red',
    marginBottom: 10,
    fontSize: 16,
  },
  message: {
    marginVertical: 10,
    textAlign: 'center',
    color: 'green',
    fontWeight: 'bold',
  },
  detailContainer: {
    flex: 1,
    alignItems: 'center',
    padding: 25,
    paddingTop: 70,
    backgroundColor: '#fff',
  },
  largeImage: {
    width: 140,
    height: 140,
    borderRadius: 70,
    marginBottom: 20,
  },
  detailName: {
    fontSize: 26,
    fontWeight: 'bold',
    marginBottom: 15,
  },
  info: {
    fontSize: 16,
    marginBottom: 8,
  },
});