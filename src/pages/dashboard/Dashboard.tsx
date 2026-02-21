import "chart.js/auto";
import { Bar, Line, Pie } from "react-chartjs-2";

export default function Dashboard() {
  return (
    <div className="w-full min-h-screen bg-gray-400 flex flex-col gap-5 items-center p-5">
      <div className="card w-1/2 h-100 bg-white flex justify-center">
        {/* رسم بياني */}
        <Bar
          className=""
          data={{
            //محور x
            labels: ["january", "february", "march", "april", "may", "june"],

            //محور y
            datasets: [
              //data 1
              {
                label: "Sales",
                data: [10, 12, 13, 8, 50, 60],
                backgroundColor: "blue",
                borderRadius: 4,
                borderColor: "black",
                borderWidth: 3,
              },
              //data 2
              {
                label: "Best Sales",
                data: [5, 2, 7, 12, 8, 15],
              },
            ],
          }}
          options={{
            animation: {
              duration: 2000,
            },
            plugins: {
              tooltip: {
                backgroundColor: "blue",
                padding: 10,
                titleMarginBottom: 10,
                boxPadding: 5,
                titleAlign: "center",
              },
              title: {
                text: "My custom bar chart",
                display: true,
                color: "orange",
                font: {
                  size: 20,
                },
              },
            },
          }}
        />
      </div>
      <div className="flex gap-5 w-full">
        <div className="card w-1/2 h-100 bg-white flex justify-center">
          {/* خط */}
          <Line
            className=""
            data={{
              labels: ["january", "february", "march", "april", "may", "june"],
              datasets: [
                {
                  label: "Total sales",
                  data: [24000, 31000, 36000, 29000, 42000, 39000],
                  borderColor: "blue",
                },
              ],
            }}
          />
        </div>
        <div className="card w-1/2 h-100 bg-white flex justify-center">
          {/* دايرة */}
          <Pie
            data={{
              labels: ["Boys", "Girls", "none"],

              datasets: [
                {
                  data: [60, 30, 20],
                  backgroundColor: ["Blue", "green", "red"],
                  hoverOffset: 10,
                  spacing: 1,
                },
              ],
            }}
            options={{
              animation: {
                duration: 2000,
              },
            }}
          />
        </div>
      </div>
    </div>
  );
}
