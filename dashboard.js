let voltageData=[], currentData=[], socData=[], tempData=[], timeData=[];

function createChart(ctx, label, color){
  return new Chart(ctx, {
    type:'line',
    data:{labels:[], datasets:[{label:label, data:[], borderColor:color, fill:false}]},
    options:{animation:false, responsive:true}
  });
}

const voltageChart = createChart(document.getElementById('voltageChart').getContext('2d'), 'Voltage (V)','blue');
const currentChart = createChart(document.getElementById('currentChart').getContext('2d'), 'Current (A)','green');
const socChart = createChart(document.getElementById('socChart').getContext('2d'), 'SOC (%)','orange');
const tempChart = createChart(document.getElementById('tempChart').getContext('2d'), 'Temperature (°C)','red');

function fetchData(){
  const role = window.location.href.includes('donor') ? 'donor' : 'receiver';
  fetch(`http://localhost/EV_Bike_Simulation/backend/fetch.php?role=${role}`)
  .then(res=>res.json())
  .then(data=>{
    if(data.length>0){
      let latest=data[data.length-1];
      const now=new Date().toLocaleTimeString();
      timeData.push(now); voltageData.push(latest.voltage); currentData.push(latest.current);
      socData.push(latest.soc); tempData.push(latest.temperature);

      if(timeData.length>20){
        timeData.shift(); voltageData.shift(); currentData.shift(); socData.shift(); tempData.shift();
      }

      voltageChart.data.labels=timeData; voltageChart.data.datasets[0].data=voltageData; voltageChart.update();
      currentChart.data.labels=timeData; currentChart.data.datasets[0].data=currentData; currentChart.update();
      socChart.data.labels=timeData; socChart.data.datasets[0].data=socData; socChart.update();
      tempChart.data.labels=timeData; tempChart.data.datasets[0].data=tempData; tempChart.update();
    }
  });
}
setInterval(fetchData,2000);

function sendVoltage(){
  const voltage = document.getElementById('transferVoltage').value;
  fetch('http://localhost/EV_Bike_Simulation/backend/insert_data.php', {
    method:'POST',
    headers:{'Content-Type':'application/x-www-form-urlencoded'},
    body:`role=donor&voltage=${voltage}&current=5&soc=80&temperature=30`
  });
}
