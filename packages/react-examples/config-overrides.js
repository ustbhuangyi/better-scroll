const {
  override,
  addWebpackAlias,
  removeModuleScopePlugin,
} = require('customize-cra')
const path = require('path')

const resolve = (dir) => {
  return path.resolve(__dirname, dir)
}

const betterScrollPackages = [
  'core',
  'indicators',
  'infinity',
  'mouse-wheel',
  'movable',
  'nested-scroll',
  'observe-dom',
  'observe-image',
  'pull-down',
  'pull-up',
  'scroll-bar',
  'shared-utils',
  'slide',
  'wheel',
  'zoom',
]

const betterScrollAliases = betterScrollPackages.reduce((aliases, name) => {
  aliases[`@better-scroll/${name}`] = resolve(`../${name}/src`)
  return aliases
}, {})

const customWebpackConfig = (config) => {
  config.resolve.extensions.push('.ts', '.tsx')

  const oneOf = config.module.rules.find((rule) => rule.oneOf).oneOf
  const packageSources = betterScrollPackages.map((name) =>
    resolve(`../${name}/src`)
  )

  oneOf.forEach((rule) => {
    if (rule.loader && rule.loader.includes('babel-loader') && rule.options) {
      rule.options.cacheDirectory = false
      if (rule.include) {
        rule.include = Array.isArray(rule.include)
          ? [...rule.include, ...packageSources]
          : [rule.include, ...packageSources]
      }
    }
  })

  oneOf.unshift({
    test: /\.ts$/,
    include: packageSources,
    use: [
      {
        loader: require.resolve('ts-loader'),
        options: {
          onlyCompileBundledFiles: true,
          configFile: path.resolve(__dirname, '../../tsconfig.json'),
          compilerOptions: {
            declaration: false,
            types: [],
          },
        },
      },
    ],
  })

  // 修改 file-loader 配置
  oneOf.map((rule) => {
    if (
      Array.isArray(rule.test) &&
      rule.options.name === 'static/media/[name].[hash:8].[ext]'
    ) {
      rule.options.esModule = false
    }
    return rule
  })

  // 添加 stylus-loader
  const stylusLoader = {
    test: /\.styl$/,
    use: [
      {
        loader: 'style-loader',
      },
      {
        loader: 'css-loader',
      },
      {
        loader: 'stylus-loader',
      },
    ],
  }
  oneOf.unshift(stylusLoader)

  return config
}

module.exports = override(
  addWebpackAlias({
    '@': resolve('src'),
    common: resolve('common'),
    ...betterScrollAliases,
  }),
  removeModuleScopePlugin(),
  customWebpackConfig
)
