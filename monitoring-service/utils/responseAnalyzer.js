const detectSlowResponse = (responseTime, threshold = 2000) => {
    return responseTime > threshold;
};

module.exports = {
    detectSlowResponse
};
