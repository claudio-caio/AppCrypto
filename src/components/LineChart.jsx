import React from 'react';
import { Line } from 'react-chartjs-2';
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title as ChartTitle,
  Tooltip,
  Legend,
  Filler,
} from 'chart.js';
import { Col, Row, Typography } from 'antd';

const { Title } = Typography;

// Register Chart.js components once (do this before any chart is rendered)
ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  ChartTitle,
  Tooltip,
  Legend,
  Filler
);

const LineChart = ({ coinHistory, currentPrice, coinName }) => {

  // 🧠 Depuración
  console.log('📊 Datos de coinHistory:', coinHistory);
  console.log('📈 Historial de precios:', coinHistory?.data?.history);
  console.log(`✅ Recibidos ${coinHistory?.data?.history?.length || 0} puntos de datos.`);

  // ✅ Evitar errores si coinHistory no existe o viene vacío
  const history = coinHistory?.data?.history || [];

  const coinPrice = [];
  const coinTimestamp = [];

  // ✅ Recorrido seguro
  for (let i = 0; i < history.length; i += 1) {
    coinPrice.push(Number(history[i].price));
    coinTimestamp.push(new Date(history[i].timestamp * 1000).toLocaleDateString()); 
    // 👆 CoinRanking usa timestamps en segundos, por eso multiplicamos por 1000
  }

  /*  coinHistory?.data?.history?.forEach(item => {
    coinPrice.push(Number(item.price));
    coinTimestamp.push(new Date(item.timestamp).toLocaleDateString());
  }); */

  const data = {
    labels: coinTimestamp,
    datasets: [
      {
        label: 'Price In USD',
        data: coinPrice,
        fill: false,
        backgroundColor: '#0071bd',
        borderColor: '#0071bd',
      },
    ],
  };

  console.log(data);

 const options = {
    scales: {
      yAxes: [
        {
          ticks: {
            beginAtZero: true,
          },
        },
      ],
    },
  };;



  return (
    <>
      <Row className="chart-header">
        <Title level={2} className="chart-title">{coinName} Price Chart </Title>
        <Col className="price-container">
          <Title level={5} className="price-change">Change: {coinHistory?.data?.change}%</Title>
          <Title level={5} className="current-price">Current {coinName} Price: $ {currentPrice}</Title>
        </Col>
      </Row>
      <Line data={data} options={options} />
    </>
  );
};

export default LineChart;
