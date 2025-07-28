import React, { useState } from "react";
import { Card, Chip } from '@mui/material'
import styled, { useTheme } from "styled-components";
import { Link, useNavigate } from "react-router-dom";
import { PieChart, Pie, Cell, Tooltip, ResponsiveContainer, Sector } from 'recharts';
import { Product } from "../../interface/distributor.interface";



type Prop = {
  heading: string;
  tags: string[];
  product: Product;
  handler: (product: Product) => void;
};



const SimpleCard: React.FC<Prop> = ({ heading, tags, product, handler }) => {
  const allStocksZero = product.stocks.every((stock) => stock.stockCount === 0);
  const theme = useTheme()
  const navigate = useNavigate()
  
  const locationData = product.stocks.reduce((acc: any, stock) => {
    if (!stock || !stock.location || stock.stockCount == null) {
      return acc;
    }
    if (!acc[stock.location]) {
      acc[stock.location] = 0;
    }
    acc[stock.location] += parseInt(stock?.stockCount);
    
    return acc;
  }, {} as { [key: string]: number });
  
  const sortedData = Object.keys(locationData)
  .map((location) => ({
    name: location,
    value: locationData[location],
  }))
  .sort((a, b) => b.value - a.value);

  const data = sortedData.map((item, index) => ({
    ...item,
    color: theme.locationColors[index]
  }));

  let uniqueLocations = [...new Set(product.stocks.sort((a,b)=>b.stockCount-a.stockCount).map(stock => stock.location))];
  
  const renderActiveShape = (props: any) => {
    const { cx, cy, innerRadius, outerRadius, startAngle, endAngle, fill } = props;
    return (
      <g>
        <Sector
          cx={cx}
          cy={cy}
          innerRadius={innerRadius}
          outerRadius={outerRadius}
          startAngle={startAngle}
          endAngle={endAngle}
          fill={fill}
        />
        <Sector
          cx={cx}
          cy={cy}
          startAngle={startAngle}
          endAngle={endAngle}
          innerRadius={outerRadius + 6}
          outerRadius={outerRadius + 12}
          fill="white"
        />
      </g>
    );
  };

  return (
    <StyledCard>
      <div className="header">
        <h3>{heading}</h3>
        <TagsContainer>
          {[...tags].reverse().map((tag, index) => (
            <StyledChip
              key={index}
              label={tag}
              bgColor={theme.tagBgs[index % theme.tagBgs.length]}
            />
          ))}
        </TagsContainer>
      </div>
      <div className="content">
        <div className="column">
          {uniqueLocations.map((location, index) => (
            <StockContainer key={index}>
              <Dot index={index} />
              <div>
              <Location>{location ? location.replace(/" ".*$/, "") : ""}</Location>
              </div>
            </StockContainer>
          ))}
        </div>
        <div className="chart">
          <ResponsiveContainer width="100%" height={250}>
            <PieChart>
              <Pie
                data={data} // Uses stockCount values
                dataKey="value" // Ensures section size is proportional
                nameKey="name"
                cx="60%"
                cy="50%"
                innerRadius={60}
                outerRadius={80}
                fill="#8884d8"
                activeShape={renderActiveShape}
              >
                
                {data.map((item, index) => (
                  <Cell key={`cell-${index}`} fill={theme.locationColors[index % theme.locationColors.length]} />
                ))}
              </Pie>
              <Tooltip wrapperStyle={{zIndex:9999}}/>
            </PieChart>
          </ResponsiveContainer>

        </div>
      </div>
      <>
        {allStocksZero ? (
          <RestockButton
            onClick={() => handler(product)}
          >
            Request Stock
          </RestockButton>
        ) : (
          <RestockButton onClick={() => navigate(`/PlaceOrder?product=${heading}`)}>
            Order
          </RestockButton>

        )
        }
      </>

    </StyledCard >
  );
};


const StyledCard = styled(Card)`
  && {
   flex: 1 1 calc(20% - 10px); 
    min-width: 375px; 
    max-width: 24%;
    min-height:33vh;
    padding:15px 10px;
    font-family:${(props) => props.theme.fontFamily};
    background-color: ${(props) => props.theme.colors.mainBackground};
    box-shadow: none;
    .header {
      display: flex;
      justify-content: space-between;
      align-items: start; 
      flex-shrink:1;
      margin-bottom: 12px;
      width: 100%;
    }
    h3 {
      font-family: 'Roboto', sans-serif;
      margin: 0;
      width:35%;
      font-size:17px;
    }

  .content {
  display: flex;
  flex: 1;
  justify-content: space-between;
  padding: 0px 15px;
  box-sizing: border-box;
  align-items: start;
  p{
  font-size:13px;  
  }
}

    .column {
      min-width: 120px; 
      display:flex;
      flex-direction:column;
      gap:20px;
    }

    .chart {
      flex: 2;
      flex-shrink: 0;
      display: flex;
      justify-content: center;
      align-items: center;
      height: 18vh;
      width: 12vw;
      margin-top:20px;
      margin-left:-30px;
    }

   .viewMoreButton {
      display: flex;
      align-items: end;
      justify-content: end;
      width: auto;
      cursor: pointer;
      margin-top:10px;
      color: ${(props) => props.theme.colors.background};
      border-radius: 4px;
      text-decoration: underline;
    }

    @media (max-width: 768px) {
      width: 40vw;
      .chart {
        height: 15vh;
        width: 22vw;
      }
    }
  }
`;

const TagsContainer = styled.div`
  display: flex;
  width: 100%;
  justify-content:end;
  align-items:end;
  flex-direction: row-reverse;
  flex-shrink: 1;
  overflow: hidden;
  text-overflow: ellipsis;
`;

const StyledChip = styled(Chip) <{ bgColor: string }>`
  && {
    display: flex;
    align-items: center;
    background-color: ${(props) => props.bgColor};
    color: white;
    width:auto;
    height:20px;
    font-size: 10px;
    margin: 0px 2px;
    border-radius: 4px;
  }
`;


const StockContainer = styled.div`
  display: flex;
  align-items: center;
  margin-bottom: 1px;
`;

const Dot = styled.span<{ index: number }>`
  width: 6px;
  height: 6px;
  border-radius: 50%;
  margin-right: 10px;
  background-color: ${(props) => props.theme.locationColors[props.index % props.theme.locationColors.length]};
  `;

const Location = styled.p`
  font-weight: 600;
  padding:0;
  margin: 0;
`;

const StockStatus = styled.p`
  margin: 5px 0;
  font-size: 12px;
  color:${(props) => props.theme.colors.subText};
  font-weight: bold;
`;

const RestockButton = styled.button`
&&{ 
position: relative; 
bottom: -10px;  
right: 5px; 
display: block;
font-weight:600;
font-size:15px;
 margin-left:auto;
 color: ${(props) => props.theme.colors.background};
 border-radius: 4px;
 text-decoration: underline;
 cursor: pointer;
 background-color:transparent;
 text-align:end;
 z-index:1000;
 border:none;
}
`

export default SimpleCard;
