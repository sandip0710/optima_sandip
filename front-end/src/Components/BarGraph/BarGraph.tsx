import Chart from "react-apexcharts";
import styled from "styled-components";
import { themes } from "../../styles/theme";
import React from "react";

const SalesTargetChart = () => {
  const statusColors = {
    red: "#CF181F",    // For alerts or critical status
    green: "#3AB24E",  // For completed/success status
    yellow: "#CDA71C", // For warning/partial status
  };

  const colors = [
    { filled: "#ABCBFF", remaining: "#AEDFFF" },
    { filled: "#71C4DF", remaining: "#FFF0C4" },
    { filled: "#A9DCFF", remaining: "#BFEFFF" },
    { filled: "#6EC6E2", remaining: "#ABCBFF" },
  ];

  const data = {
    year: "2024-2025",
    quarters: [
      {
        quarter: "Q1",
        target: 200000,
        actual: 100000,
        status: "warning",
        monthly_data: [
          { month: "Apr", actual: 120, target: 150, last_year: 100 },
          { month: "May", actual: 140, target: 150, last_year: 110 },
          { month: "June", actual: 150, target: 150, last_year: 130 },
        ],
      },
      {
        quarter: "Q2",
        target: 100000,
        actual: 50000,
        status: "warning",
        monthly_data: [
          { month: "July", actual: 90, target: 100, last_year: 80 },
          { month: "Aug", actual: 95, target: 100, last_year: 85 },
          { month: "Sept", actual: 100, target: 100, last_year: 90 },
        ],
      },
      {
        quarter: "Q3",
        target: 500000,
        actual: 100000,
        status: "critical",
        monthly_data: [
          { month: "Oct", actual: 300, target: 400, last_year: 250 },
          { month: "Nov", actual: 350, target: 400, last_year: 300 },
          { month: "Dec", actual: 400, target: 400, last_year: 350 },
        ],
      },
      {
        quarter: "Q4",
        target: 200000,
        actual: 10000,
        status: "critical", // Will use red
        monthly_data: [
          { month: "Jan", actual: 150, target: 200, last_year: 130 },
          { month: "Feb", actual: 170, target: 200, last_year: 150 },
          { month: "Mar", actual: 200, target: 200, last_year: 180 },
        ],
      },
    ],
  };

  // Updated bar chart options with new colors
  const options: any = {
    chart: {
      type: "bar",
      stacked: false,
      toolbar: { show: false },
    },
    colors: [statusColors.green, "#0973BA", "#71C4DF"], // Using green for actual data
    dataLabels: { enabled: false },
    stroke: {
      show: true,
      width: 2,
      colors: ["transparent"],
    },
    xaxis: {
      categories: data.quarters.flatMap((quarter) =>
        quarter.monthly_data.map((month) => month.month)
      ),
      axisBorder: { show: true },
      axisTicks: { show: true },
    },
    yaxis: {
      labels: {
        formatter: function (value: number) {
          const maxValue = Math.max(
            ...data.quarters.flatMap((q) =>
              q.monthly_data.map((m) => m.target)
            )
          );
          if (value > maxValue + 100) {
            return "";
          }
          return value.toLocaleString();
        },
      },
      max:
        Math.max(
          ...data.quarters.flatMap((q) =>
            q.monthly_data.map((m) => m.target)
          )
        ) + 200,
      axisTicks: { show: false },
      axisBorder: { show: false },
    },
    grid: {
      show: true,
      borderColor: "#9E9E9E",
      strokeDashArray: 4,
      xaxis: {
        lines: {
          show: true,
        },
      },
      yaxis: {
        lines: {
          show: true,
        },
      },
    },
    tooltip: {
      shared: true,
      intersect: false,
      style: {
        fontSize: "12px",
      },
      marker: {
        show: true,
      },
    },
    legend: {
      position: "bottom",
      horizontalAlign: "right",
      markers: {
        radius: 12,
      },
    },
  };

  const series = [
    {
      name: "Actual",
      data: data.quarters.flatMap((quarter) =>
        quarter.monthly_data.map((month) => month.actual)
      ),
    },
    {
      name: "Target",
      data: data.quarters.flatMap((quarter) =>
        quarter.monthly_data.map((month) => month.target)
      ),
    },
    {
      name: "Last Year's Sale",
      data: data.quarters.flatMap((quarter) =>
        quarter.monthly_data.map((month) => month.last_year)
      ),
    },
  ];

  // Arc data with status-based colors
  const arcData = data.quarters.map((quarter, index) => {
    const percentage = (quarter.actual / quarter.target) * 100;
    let arcColor = statusColors.green;

    if (quarter.status === "critical") {
      arcColor = statusColors.red;
    } else if (quarter.status === "warning") {
      arcColor = statusColors.yellow;
    }


    return {
      target: quarter.target,
      actual: quarter.actual,
      percentage,
      quarter: quarter.quarter,
      color: arcColor,
      status: quarter.status,
      colors: colors[index],
    };
  });

  // Pie chart configuration with new colors
  const productData = [
    { product: "Product A", total: 300, status: "completed" },
    { product: "Product B", total: 250, status: "warning" },
    { product: "Product C", total: 200, status: "critical" },
    { product: "Product D", total: 250, status: "completed" },
  ];

  const totalSales = productData.reduce((acc, item) => acc + item.total, 0);
  const pieChartSeries = productData.map((item) => {
    const percentage = (item.total / totalSales) * 100;
    return parseFloat(percentage.toFixed(2));
  });

  const pieColors = productData.map((product) => {
    switch (product.status) {
      case "completed":
        return statusColors.green;
      case "warning":
        return statusColors.yellow;
      case "critical":
        return statusColors.red;
      default:
        return "#0973BA";
    }
  });

  const pieChartOptions: any = {
    chart: {
      type: "donut",
      toolbar: { show: false },
    },
    plotOptions: {
      pie: {
        startAngle: 90,
        endAngle: 360,
        donut: {
          size: "45%",
          labels: {
            show: true,
            name: {
              show: true,
            },
            value: {
              show: true,
              fontSize: "20px",
              color: `${(props) => props.theme.colors.subText}`,
            },
            total: {
              show: true,
              label: "Purchased",
              formatter: () => `${totalSales}`,
              fontSize: "19px",
              color: "#000",
              fontWeight: "bold",
            },
          },
        },
      },
    },
    labels: productData.map((item) => item.product),
    colors: pieColors,
    legend: {
      show: false,
    },
    dataLabels: {
      enabled: true,
      formatter: function (_: any, opts: any) {
        return opts.w.config.labels[opts.seriesIndex];
      },
      style: {
        fontSize: "13px",
        colors: ["#000"],
        fontWeight: "normal",
      },
    },
    stroke: {
      width: 15,
      colors: ["#fff"],
      lineCap: "round",
    },
    tooltip: {
      enabled: true,
      y: {
        formatter: (val: number) => `${val} units`,
      },
    },
  };

  return (
    <MainWrapper>
      <PresentationWrapper>
        <GraphWrapper>
          <div>
            <HeaderText>Sales Target Year - {data.year}</HeaderText>
            <Wrapper>
              {arcData.map((arc, index) => (
                <ArcWrapper key={index}>
                  <Chart
                    options={{
                      chart: {
                        type: "radialBar",
                        toolbar: { show: false },
                      },
                      plotOptions: {
                        radialBar: {
                          startAngle: -90,
                          endAngle: 90,
                          hollow: {
                            size: "60%",
                          },
                          track: {
                            background: arc.colors.remaining,
                            strokeWidth: "80%",
                          },
                          dataLabels: {
                            show: false,
                          },
                        },
                      },
                      colors: [arc.color],
                      labels: [""],
                    }}
                    series={[arc.percentage]}
                    type="radialBar"
                    width={180}
                    height={180}
                  />
                  <Container>
                    <BoldText>{arc.target.toLocaleString()}</BoldText>
                    <SubText>{arc.quarter}</SubText>
                    <StatusIndicator status={arc.status}>
                      {arc.status === "critical"
                        ? "Behind"
                        : arc.status === "warning"
                          ? "On Track"
                          : "Ahead"}
                    </StatusIndicator>
                  </Container>
                </ArcWrapper>
              ))}
            </Wrapper>
            <Chart
              options={options}
              series={series}
              type="bar"
              width={800}
              height={480}
            />
          </div>
        </GraphWrapper>
        <PieChartWrapper>
          <HeaderWrapper>
            <HeaderText>Product Wise Sale</HeaderText>
          </HeaderWrapper>
          <PieChart>
            <Chart
              options={pieChartOptions}
              series={pieChartSeries}
              type="donut"
              width={400}
            />
          </PieChart>
        </PieChartWrapper>
      </PresentationWrapper>
    </MainWrapper>
  );
};

export default React.memo(SalesTargetChart);

const StatusIndicator = styled.div<{ status: string }>`
  font-size: 12px;
  font-weight: bold;
  margin-top: 5px;
  color: ${(props) => {
    switch (props.status) {
      case "critical":
        return "#CF181F";
      case "warning":
        return "#CDA71C";
      default:
        return "#3AB24E";
    }
  }};
`;

// Rest of your styled components remain the same...
const Wrapper = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: end;
  width: 100%;
  padding: 0 20px;
  padding-left: 40px;
  padding-right: 20px;
  margin-bottom: 0px;
  box-sizing: border-box;
  height: 100%;
`;

const ArcWrapper = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  position: relative;
  width: 185px;
  margin-bottom: -124px;
  height: 118px;
  text-align: center;
  background-color: transparent;
`;

const PresentationWrapper = styled.div`
  display: flex;
  width: 100%;
  gap: 10px;
`;

const GraphWrapper = styled.div`
  flex: 1.5;
  display: flex;
  height: 72vh;
  padding: 0px 60px;
  margin: 0px 0px;
  justify-content: center;
  align-items: center;
  background-color: #fff;
  box-sizing: border-box;
  overflow: hidden;
  border-radius: 10px;
  background-color: #fff;
  font-family: ${(props) => props.theme.fontFamily};
  @media (max-width: 1024px) {
    height: 40vh;
    padding: 0px 20px;
    margin: 10px 0px;
  }

  @media (max-width: 768px) {
    flex: 1;
    height: 40vh;
    padding: 10px;
    border-radius: 8px;
  }

  @media (max-width: 480px) {
    flex: 1;
    height: 40vh;
    padding: 5px;
    border-radius: 5px;
    margin: 5px 0px;
  }
`;

const HeaderText = styled.h2`
  font-size: 20px;
  margin: 0px;
  padding: 0px;
  padding-top: 30px;
  margin-left: 50px;
  color: ${(props) => props.theme.colors.subText};
`;

const PieChartWrapper = styled.div`
  background-color: ${(props) => props.theme.colors.primary};
  height: 55vh;
  display: flex;
  flex-direction: column;
  justify-content: start;
  border-radius: 10px;
  align-items: center;
  flex: 1;
  font-family: ${(props) => props.theme.fontFamily};
`;

const HeaderWrapper = styled.div`
  display: flex;
  width: 100%;
  justify-content: start;
  align-items: start;
`;

const PieChart = styled.div`
  display: flex;
`;

const MainWrapper = styled.div`
  padding: 0px 20px;
  display: flex;
  flex-direction: column;
  justify-content: center;
  border-radius: 5px;
  margin-bottom: 20px;
`;

const Container = styled.div`
  position: absolute;
  margin-top: 50px;
  font-size: 12px;
  text-align: center;
`;

const BoldText = styled.div`
  font-weight: bold;
`;

const SubText = styled.div`
  font-weight: bold;
  color: ${(props) => props.theme.colors.subText};
`;