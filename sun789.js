const express = require('express');
const axios = require('axios');
const cors = require('cors');

const app = express();
const PORT = 3000;

// Middleware
app.use(cors());
app.use(express.json());

// API endpoint cho sun789
app.get('/api/sun789', async (req, res) => {
  try {
    // Gọi API gốc sun789
    const response = await axios.get('https://sun789t.hacksieucap.pro/sun789dd', {
      timeout: 10000
    });
    
    // Chuyển đổi dữ liệu theo yêu cầu
    const transformedData = {
      ...response.data,
      phien_hien_tai: response.data.phien_dudoan,
      do_tin_cay: response.data.ty_le_thanh_cong,
      du_doan: response.data.du_doan_van_sau,
    };
    
    // Xóa các trường cũ
    delete transformedData.phien_dudoan;
    delete transformedData.ty_le_thanh_cong;
    delete transformedData.du_doan_van_sau;
    delete transformedData.id;
    
    // Trả về dữ liệu đã chuyển đổi
    res.json(transformedData);
  } catch (error) {
    console.error('Error sun789:', error.message);
    res.status(500).json({ 
      success: false, 
      error: 'Không thể lấy dữ liệu từ API sun789' 
    });
  }
});

// Root endpoint
app.get('/', (req, res) => {
  res.json({
    message: 'Sun789 API Proxy Server đang hoạt động',
    endpoint: '/api/sun789',
    documentation: 'Trả về dữ liệu xổ số với tên trường đã được chuyển đổi'
  });
});

// Khởi động server
app.listen(PORT, () => {
  console.log(`Server sun789 đang chạy tại http://localhost:${PORT}`);
  console.log(`Endpoint: http://localhost:${PORT}/api/sun789`);
});
