import Advisory from "../models/Advisory.js";

export const getAdvisories = async (req, res) => {
  try {
    const { crop, language } = req.query;

    const filter = {
      verified: true
    };

    if (crop) {
      filter.crop = {
        $regex: crop,
        $options: "i"
      };
    }

    if (language) {
      filter.language = language;
    }

    const advisories = await Advisory.find(filter)
      .sort({ createdAt: -1 })
      .limit(100);

    res.status(200).json({
      success: true,
      count: advisories.length,
      advisories
    });

  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Unable to fetch advisories"
    });
  }
};