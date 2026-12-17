const { DataTypes } = require('sequelize')
const db = require('../db/conn')

const Camiseta = db.define('camiseta',{
    codCamiseta : {
        type: DataTypes.INTEGER,
        autoIncrement: true,
        primaryKey: true
    },
    nomeCamiseta:{
        type: DataTypes.STRING(40),
        allowNull: false
    },
    tipo:{
        type: DataTypes.ENUM('REGATA','POLO','TSHIRT'),
        allowNull: false
    },
    precoUnitario:{
        type: DataTypes.DECIMAL(10,2),
        allowNull: false
    },
    quantidadeEstoque:{
        type: DataTypes.INTEGER,
        defaultValue: 0.00,
        allowNull: false
    }
},{
    timestamps: false,
    tableName: 'camisetas'
})

module.exports = Camiseta
