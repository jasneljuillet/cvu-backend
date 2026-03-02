const prisma = require("../prisma");

const getAllPersons = async (req, res) => {
  try {
    const persons = await prisma.person.findMany({
      include: {
        roles: {
          include: {
            role: true,
          },
        },
      },
    });

    res.json(persons);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Server error" });
  }
};

module.exports = { getAllPersons };
