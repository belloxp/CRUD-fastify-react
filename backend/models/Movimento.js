const { DataTypes } = require('sequelize')
const db = require('../db/conn')

const Movimento = db.define('movimento',{
    codMovimento:{
        type: DataTypes.INTEGER,
        primaryKey: true,
        autoIncrement: true
    },
    idUsuario:{
        type: DataTypes.INTEGER,
        references: {
            model: 'usuarios',
            key: 'codUsuario'
        },
        allowNull: false
    },
    idCamiseta:{
        type: DataTypes.INTEGER,
        references: {
            model: 'camisetas',
            key: 'codCamiseta'
        },
        allowNull: false
    },
    tipo:{
        type: DataTypes.ENUM('COMPRA','VENDA'),
        allowNull: false
    },
    quantidade:{
        type: DataTypes.INTEGER,
        allowNull: false
    },
    valorTotal:{
        type: DataTypes.DECIMAL(10,2),
        allowNull: false
    },
    data:{
        type:DataTypes.DATEONLY,
        allowNull: false
    }
},{
    timestamps: false,
    tableName: 'movimentos'
})

module.exports = Movimento