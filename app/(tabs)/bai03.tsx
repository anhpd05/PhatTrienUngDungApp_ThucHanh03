import React, { useState } from "react";
import {
  ActivityIndicator,
  Alert,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";

interface DuLieuThoiTiet {
  thanhPho: string;
  viDo: number;
  kinhDo: number;
  nhietDo: number;
  tocDoGio: number;
  thoiGian: string;
}

const Bai03 = () => {
  const [tenThanhPho, setTenThanhPho] = useState<string>("");
  const [duLieuThoiTiet, setDuLieuThoiTiet] = useState<DuLieuThoiTiet | null>(
    null
  );
  const [loading, setloading] = useState<boolean>(false);

  // Hàm lấy tọa độ từ tên thành phố
  const layToaDo = async (thanhPho: string) => {
    try {
      const response = await fetch(
        `https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(
          thanhPho
        )}&count=1&language=en&format=json`
      );
      const data = await response.json();

      if (data.results && data.results.length > 0) {
        return {
          viDo: data.results[0].latitude,
          kinhDo: data.results[0].longitude,
          ten: data.results[0].name,
        };
      }
      throw new Error("Không tìm thấy thành phố");
    } catch (error) {
      throw new Error("Lỗi khi tìm thành phố");
    }
  };

  // Hàm lấy dữ liệu thời tiết
  const layDuLieuThoiTiet = async (viDo: number, kinhDo: number) => {
    try {
      const response = await fetch(
        `https://api.open-meteo.com/v1/forecast?latitude=${viDo}&longitude=${kinhDo}&hourly=temperature_2m,wind_speed_10m`
      );
      const data = await response.json();

      if (data.hourly) {
        return {
          nhietDo: data.hourly.temperature_2m[0],
          tocDoGio: data.hourly.wind_speed_10m[0],
          thoiGian: data.hourly.time[0],
        };
      }
      throw new Error("Không lấy được dữ liệu thời tiết");
    } catch (error) {
      throw new Error("Lỗi khi lấy dữ liệu thời tiết");
    }
  };

  const xuLyXemThoiTiet = async () => {
    if (tenThanhPho.trim() === "") {
      Alert.alert("Lỗi", "Vui lòng nhập tên thành phố!");
      return;
    }

    setloading(true);
    setDuLieuThoiTiet(null);

    try {
      // Lấy tọa độ
      const toaDo = await layToaDo(tenThanhPho.trim());

      // Lấy dữ liệu thời tiết
      const thoiTiet = await layDuLieuThoiTiet(toaDo.viDo, toaDo.kinhDo);

      setDuLieuThoiTiet({
        thanhPho: toaDo.ten,
        viDo: toaDo.viDo,
        kinhDo: toaDo.kinhDo,
        nhietDo: thoiTiet.nhietDo,
        tocDoGio: thoiTiet.tocDoGio,
        thoiGian: thoiTiet.thoiGian,
      });
    } catch (error) {
      Alert.alert(
        "Lỗi",
        error instanceof Error ? error.message : "Có lỗi xảy ra"
      );
    } finally {
      setloading(false);
    }
  };

  const dinhDangThoiGian = (chuoiThoiGian: string) => {
    const ngayThang = new Date(chuoiThoiGian);
    return ngayThang.toLocaleString("vi-VN");
  };

  return (
    <ScrollView style={styles.container}>
      <Text style={styles.header}>Ứng dụng Thời Tiết</Text>

      <View style={styles.inputContainer}>
        <TextInput
          value={tenThanhPho}
          onChangeText={setTenThanhPho}
          placeholder="Nhập tên thành phố (VD: Hà Nội, TP.HCM)"
          style={styles.cityInput}
          autoCorrect={false}
          returnKeyType="search"
          onSubmitEditing={xuLyXemThoiTiet}
        />

        <TouchableOpacity
          style={[styles.button, loading && styles.buttonDisabled]}
          onPress={xuLyXemThoiTiet}
          disabled={loading}
        >
          <Text style={styles.buttonText}>
            {loading ? "Đang tải..." : "Xem thời tiết"}
          </Text>
        </TouchableOpacity>
      </View>

      {loading && (
        <View style={styles.loadingContainer}>
          <ActivityIndicator size="large" color="#007AFF" />
          <Text style={styles.loadingText}>Đang tải...</Text>
        </View>
      )}

      {duLieuThoiTiet && !loading && (
        <View style={styles.weatherContainer}>
          <Text style={styles.cityName}>{duLieuThoiTiet.thanhPho}</Text>

          <View style={styles.weatherCard}>
            <View style={styles.weatherItem}>
              <Text style={styles.weatherLabel}>🌡️ Nhiệt độ hiện tại:</Text>
              <Text style={styles.weatherValue}>
                {duLieuThoiTiet.nhietDo}°C
              </Text>
            </View>

            <View style={styles.separator} />

            <View style={styles.weatherItem}>
              <Text style={styles.weatherLabel}>💨 Tốc độ gió:</Text>
              <Text style={styles.weatherValue}>
                {duLieuThoiTiet.tocDoGio} km/h
              </Text>
            </View>

            <View style={styles.separator} />

            <View style={styles.weatherItem}>
              <Text style={styles.weatherLabel}>📍 Tọa độ:</Text>
              <Text style={styles.weatherValue}>
                {duLieuThoiTiet.viDo.toFixed(2)},{" "}
                {duLieuThoiTiet.kinhDo.toFixed(2)}
              </Text>
            </View>

            <View style={styles.separator} />

            <View style={styles.weatherItem}>
              <Text style={styles.weatherLabel}>⏰ Thời gian:</Text>
              <Text style={styles.weatherValue}>
                {dinhDangThoiGian(duLieuThoiTiet.thoiGian)}
              </Text>
            </View>
          </View>
        </View>
      )}
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    backgroundColor: "#f0f8ff",
  },
  header: {
    fontSize: 24,
    fontWeight: "bold",
    textAlign: "center",
    marginBottom: 30,
    color: "#333",
  },
  inputContainer: {
    marginBottom: 20,
  },
  cityInput: {
    borderColor: "#007AFF",
    borderWidth: 2,
    paddingHorizontal: 15,
    paddingVertical: 12,
    borderRadius: 10,
    marginBottom: 15,
    fontSize: 16,
    backgroundColor: "white",
  },
  button: {
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "#007AFF",
    paddingHorizontal: 20,
    paddingVertical: 15,
    borderRadius: 10,
  },
  buttonDisabled: {
    backgroundColor: "#ccc",
  },
  buttonText: {
    color: "white",
    fontSize: 18,
    fontWeight: "600",
  },
  loadingContainer: {
    alignItems: "center",
    marginTop: 30,
  },
  loadingText: {
    marginTop: 10,
    fontSize: 16,
    color: "#007AFF",
  },
  weatherContainer: {
    marginTop: 20,
  },
  cityName: {
    fontSize: 22,
    fontWeight: "bold",
    textAlign: "center",
    marginBottom: 20,
    color: "#333",
  },
  weatherCard: {
    backgroundColor: "white",
    borderRadius: 15,
    padding: 20,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.25,
    shadowRadius: 3.84,
    elevation: 5,
  },
  weatherItem: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingVertical: 10,
  },
  weatherLabel: {
    fontSize: 16,
    color: "#555",
    flex: 1,
  },
  weatherValue: {
    fontSize: 16,
    fontWeight: "bold",
    color: "#007AFF",
    textAlign: "right",
  },
  separator: {
    height: 1,
    backgroundColor: "#eee",
    marginVertical: 5,
  },
});

export default Bai03;
