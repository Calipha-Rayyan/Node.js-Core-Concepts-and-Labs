import os from "os";

function formatUptime(totalSeconds) {
  const seconds = Math.floor(totalSeconds);
  const hours = Math.floor(seconds / 3600);
  const minutes = Math.floor((seconds % 3600) / 60);
  const remainingSeconds = seconds % 60;
  return hours + "h " + minutes + "m " + remainingSeconds + "s";
}

function memoryUsagePercent() {
  const total = os.totalmem();
  const free = os.freemem();
 
  return ((total - free )/ total) * 100;
  
}

function printSystemInfo() {
  console.log('--- OS INFORMATION ---');
  console.log('OS Type:', os.type());
  console.log('Platform:', os.platform());
  console.log('Architecture:', os.arch());
  console.log('Release:', os.release());
  console.log('System Uptime:', formatUptime(os.uptime()));

  console.log('\n--- CPU CORES ---');
  const cpuCores = os.cpus();
  cpuCores.forEach((core, index) => {
    console.log("Core", index + 1, "Model:", core.model);
    console.log("Core", index + 1, "Speed:", core.speed, "MHz");
  });

  const memPercent = memoryUsagePercent();
  console.log('\n--- MEMORY ---');
  console.log("Memory Usage:", memPercent.toFixed(2) + "%");

  console.log('\n--- NETWORK INTERFACES ---');
  const networkInterfaces = os.networkInterfaces();
  let foundExternal = false;

    Object.keys(networkInterfaces).forEach(function (interfaceName) {
      const addressList = networkInterfaces[interfaceName] || [];
      addressList.forEach(function (addr) {
        if (addr.internal){
           return;
        }
        foundExternal = true;
        console.log(interfaceName + ': ' + addr.family + ' ' + addr.address);
      });
    });

  if (!foundExternal) {
    console.log('No external network interfaces found.');
  }

  console.log('\n--- DIRECTORIES ---');
  console.log('Home Directory:', os.homedir());
  console.log('Temp Directory:', os.tmpdir());
}

function startMonitor() {
  console.log('\n--- RESOURCE MONITOR (Every 5s for 30s) ---');

  const samples = [];
  let count = 0;
  const maxSamples = 6; // 6 samples * 5 seconds = 30 seconds

  const timer = setInterval(() => {
    count += 1;

    const loadAverage = os.loadavg()[0];
    const memPercent = memoryUsagePercent();
    const freePercent = (os.freemem() / os.totalmem()) * 100;

    samples.push({ cpuLoad: loadAverage, memoryUsed: memPercent });

    console.log("Sample " + count + ": CPU Load(1m)=" + loadAverage.toFixed(2) + ", Memory Used=" + memPercent.toFixed(2) + "%");

    if (freePercent < 20) {
      console.log('WARNING: Free memory is below 20% of total memory.');
    }

    if (count === maxSamples) {
      clearInterval(timer);

      let totalCpu = 0;
      let totalMemory = 0;
      samples.forEach((sample) => {
        totalCpu += sample.cpuLoad;
        totalMemory += sample.memoryUsed;
      });

      const avgCpu = totalCpu / samples.length;
      const avgMemory = totalMemory / samples.length;

      console.log('\n--- SUMMARY REPORT ---');
      console.log("Total Samples: " + samples.length);
      console.log("Average CPU Load(1m): " + avgCpu.toFixed(2));
      console.log("Average Memory Used: " + avgMemory.toFixed(2) + "%");
      console.log('Monitoring complete.');
    }
  }, 5000);
}

printSystemInfo();
startMonitor();
