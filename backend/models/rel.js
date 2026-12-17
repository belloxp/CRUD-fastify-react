const Movimento = require('../models/Movimento')
const Usuario = require('../models/Usuario')
const Camiseta = require('../models/Camiseta')

Usuario.hasMany(Movimento,{
    foreignKey: 'idUsuario',
    as: 'movimentoUsuario',
    onDelete: 'CASCADE'
})

Movimento.belongsTo(Usuario,{
    foreignKey: 'idUsuario',
    as: 'usuarioMovimento',
    allowNull: false
})

Camiseta.hasMany(Movimento,{
    foreignKey: 'idCamiseta',
    as: 'movimentoCamiseta',
    onDelete: 'CASCADE'
})

Movimento.belongsTo(Camiseta,{
    foreignKey: 'idCamiseta',
    as: 'camisetaMovimento',
    allowNull: false
})

module.exports = { Usuario, Camiseta, Movimento }
