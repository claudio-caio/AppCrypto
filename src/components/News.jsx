import React, { useState } from "react";
import { Select, Typography, Row, Col, Avatar, Card } from "antd";
import moment from "moment";
import { useGetCryptosQuery } from "../services/cryptoApi";
import { useGetCryptoNewsQuery } from "../services/cryptoNewsApi";
import Loader from "./Loader";

const demoImage =
  "https://www.bing.com/th?id=OVFT.mpzuVZnv8dwIMRfQGPbOPC&pid=News";

const { Text, Title } = Typography;
const { Option } = Select;

const News = ({ simplified }) => {
  const [newsCategory, setNewsCategory] = useState("cryptocurrency");
  const { data: cryptosList } = useGetCryptosQuery(100);
  const count = simplified ? 6 : 12;

  const { data: cryptoNews, isFetching, error } = useGetCryptoNewsQuery({
    newsCategory,
    count,
  });

  //console.log("🟩 Noticias recibidas:", cryptoNews);

  if (isFetching) return <Loader />;

  if (error) {
    console.error("Error al cargar las noticias:", error);
    return <p>⚠️ Error al cargar las noticias.</p>;
  }

  if (!cryptoNews?.results?.length) {
    return <p>⚠️ No se encontraron noticias de criptomonedas.</p>;
  }

  return (
    <Row gutter={[24, 24]}>
      {!simplified && (
        <Col span={24}>
          <Select
            showSearch
            className="select-news"
            placeholder="Selecciona una Cripto"
            onChange={(value) => setNewsCategory(value)}
          >
            <Option value="cryptocurrency">Cryptocurrency</Option>
            {cryptosList?.data?.coins?.map((currency) => (
              <Option key={currency.name} value={currency.name}>
                {currency.name}
              </Option>
            ))}
          </Select>
        </Col>
      )}

      {cryptoNews.results.slice(0, count).map((news, i) => (
        <Col xs={24} sm={12} lg={8} key={i}>
          <Card hoverable className="news-card">
            <a href={news.link} target="_blank" rel="noreferrer">
              <div className="news-image-container">
                <Title className="news-title" level={4}>
                  {news.title}
                </Title>
                <img
                  style={{ maxWidth: "200px", maxHeight: "100px" }}
                  src={news.image_url || demoImage}
                  alt="news"
                />
              </div>
              <p>
                {news.description
                  ? news.description.length > 100
                    ? `${news.description.substring(0, 100)}...`
                    : news.description
                  : "No description available"}
              </p>
              <div className="provider-container">
                <div>
                  <Avatar src={demoImage} alt="provider" />
                  <Text className="provider-name">
                    {news.source_id || "Unknown"}
                  </Text>
                </div>
                <Text>
                  {moment(news.pubDate).startOf("ss").fromNow()}
                </Text>
              </div>
            </a>
          </Card>
        </Col>
      ))}
    </Row>
  );
};

export default News;

